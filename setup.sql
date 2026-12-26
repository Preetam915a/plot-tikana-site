create table staff(email text primary key, role text not null default 'dealer' check(role in('host','dealer')));
create table settings(id int primary key check(id=1), site_name text default 'Plot Tikana', tagline text default 'Plots for sale near you', phone text default '', color text default '#1d5c3a');
insert into settings(id) values(1);
create table plots(id bigint generated always as identity primary key, title text not null, location text not null, size text, price numeric, status text default 'Available', photo text, owner text default lower(auth.jwt()->>'email'));
create table plot_private(plot_id bigint primary key references plots on delete cascade, seller text);
create function my_role() returns text language sql stable security definer set search_path=public as
 $$ select role from staff where email=lower(auth.jwt()->>'email') $$;
alter table staff enable row level security;
alter table settings enable row level security;
alter table plots enable row level security;
alter table plot_private enable row level security;
create policy a on staff for all using(my_role()='host') with check(my_role()='host' and role='dealer');
create policy b on settings for select using(true);
create policy c on settings for update using(my_role()='host');
create policy d on plots for select using(true);
create policy e on plots for all using(my_role()='host' or (my_role()='dealer' and owner=lower(auth.jwt()->>'email')))
 with check(my_role()='host' or (my_role()='dealer' and owner=lower(auth.jwt()->>'email')));
create policy f on plot_private for all using(my_role()='host' or (my_role()='dealer' and exists(select 1 from plots p where p.id=plot_id and p.owner=lower(auth.jwt()->>'email'))))
 with check(my_role()='host' or (my_role()='dealer' and exists(select 1 from plots p where p.id=plot_id and p.owner=lower(auth.jwt()->>'email'))));
insert into storage.buckets(id,name,public) values('photos','photos',true);
create policy g on storage.objects for insert with check(bucket_id='photos' and public.my_role() is not null);
-- Change this to YOUR email (small letters):
insert into staff values('you@gmail.com','host');
