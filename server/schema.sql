-- Электронный журнал 26-DCPS-02: серверная защита (Supabase / PostgreSQL)
-- Оценки хранятся на сервере. Правила (RLS) проверяет база, а не браузер,
-- поэтому студент физически не может изменить оценку, даже если поправит код сайта.

create table public.teachers (
  id uuid primary key references auth.users on delete cascade,
  full_name text not null,
  subjects text[] not null default '{}',
  is_curator boolean not null default false
);

create table public.students (
  id uuid primary key references auth.users on delete cascade,
  full_name text not null,
  group_code text not null default '26-DCPS-02'
);

create table public.lessons (
  id text primary key,              -- например w16d0p4-123
  subject text not null,
  lesson_date date not null,
  pair smallint not null,
  kind text not null,               -- Лекция, Занятие, Практика, СРОП, Ментор
  topic text
);

create table public.marks (
  student_id uuid references public.students on delete cascade,
  lesson_id text references public.lessons on delete cascade,
  present boolean not null default true,
  score smallint check (score between 0 and 100),
  updated_by uuid references public.teachers,
  updated_at timestamptz not null default now(),
  primary key (student_id, lesson_id)
);

create table public.submissions (
  student_id uuid references public.students on delete cascade,
  lesson_id text references public.lessons on delete cascade,
  status text not null check (status in ('todo','work','done')),
  link text,
  updated_at timestamptz not null default now(),
  primary key (student_id, lesson_id)
);

create table public.materials (
  id bigint generated always as identity primary key,
  lesson_id text references public.lessons on delete cascade,
  title text not null,
  url text,
  created_by uuid references public.teachers default auth.uid(),
  created_at timestamptz not null default now()
);

-- Может ли текущий пользователь вести этот предмет
create or replace function public.teaches(subj text) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from teachers t
                 where t.id = auth.uid() and (t.is_curator or subj = any(t.subjects)));
$$;
create or replace function public.is_teacher() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from teachers where id = auth.uid());
$$;

alter table teachers    enable row level security;
alter table students    enable row level security;
alter table lessons     enable row level security;
alter table marks       enable row level security;
alter table submissions enable row level security;
alter table materials   enable row level security;

-- Кто есть кто
create policy "teacher sees self"      on teachers for select using (id = auth.uid() or is_teacher());
create policy "student sees self"      on students for select using (id = auth.uid() or is_teacher());

-- Расписание и материалы видят все вошедшие; добавлять материалы может только преподаватель предмета
create policy "lessons read"           on lessons   for select using (auth.uid() is not null);
create policy "materials read"         on materials for select using (auth.uid() is not null);
create policy "materials add"          on materials for insert with check (
  teaches((select subject from lessons l where l.id = lesson_id)));

-- Оценки: студент видит только свои, менять может только преподаватель этого предмета
create policy "marks read own or teacher" on marks for select using (
  student_id = auth.uid() or teaches((select subject from lessons l where l.id = lesson_id)));
create policy "marks write teacher" on marks for insert with check (
  teaches((select subject from lessons l where l.id = lesson_id)));
create policy "marks update teacher" on marks for update using (
  teaches((select subject from lessons l where l.id = lesson_id)));

-- Сдача заданий: студент отмечает только свои, преподаватель предмета видит
create policy "subm read"   on submissions for select using (
  student_id = auth.uid() or teaches((select subject from lessons l where l.id = lesson_id)));
create policy "subm insert" on submissions for insert with check (student_id = auth.uid());
create policy "subm update" on submissions for update using (student_id = auth.uid());
