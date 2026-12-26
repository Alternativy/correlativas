create table public.student_progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  progress jsonb not null default '{"version":2,"sociales":{},"publicidad":{},"audiovision":{}}'::jsonb,
  last_career_id text,
  updated_at timestamptz not null default now(),
  constraint student_progress_progress_is_object
    check (jsonb_typeof(progress) = 'object')
);

alter table public.student_progress enable row level security;

create policy "Users can read their own progress"
  on public.student_progress
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can insert their own progress"
  on public.student_progress
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users can update their own progress"
  on public.student_progress
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Users can delete their own progress"
  on public.student_progress
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

grant select, insert, update, delete on table public.student_progress to authenticated;

notify pgrst, 'reload schema';
