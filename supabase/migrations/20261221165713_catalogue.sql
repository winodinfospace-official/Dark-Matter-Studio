
create table public.dms_categories (
 id text primary key, sector text not null check (sector in ('Commercial','Residential')), name text not null,
 position integer not null, published boolean not null default false
);
alter table public.dms_categories enable row level security;
revoke all on public.dms_categories from public, anon, authenticated;
grant select on public.dms_categories to anon, authenticated;
create policy read_published on public.dms_categories for select to anon, authenticated
 using (published);
insert into public.dms_categories values
('office-furnishings', 'Commercial', 'Office furnishings', 0, true),
('storage-solutions', 'Commercial', 'Storage solutions', 1, true),
('workstations', 'Commercial', 'Workstations', 2, true),
('lounge-spaces', 'Commercial', 'Lounge spaces', 3, true),
('cafeterias', 'Commercial', 'Cafeterias', 4, true),
('conference-rooms', 'Commercial', 'Conference rooms', 5, true),
('boardrooms', 'Commercial', 'Boardrooms', 6, true),
('complete-workspace-customisation', 'Commercial', 'Complete workspace customisation', 7, true),
('kitchens', 'Residential', 'Kitchens', 8, true),
('wardrobes', 'Residential', 'Wardrobes', 9, true),
('grocery-units', 'Residential', 'Grocery units', 10, true),
('tv-units', 'Residential', 'TV units', 11, true),
('sit-out-furniture', 'Residential', 'Sit-out furniture', 12, true),
('dining-sets', 'Residential', 'Dining sets', 13, true),
('pooja-units', 'Residential', 'Pooja units', 14, true),
('living-rooms', 'Residential', 'Living rooms', 15, true),
('foyer-units', 'Residential', 'Foyer units', 16, true),
('study-units', 'Residential', 'Study units', 17, true),
('home-theatres', 'Residential', 'Home theatres', 18, true),
('loose-furniture', 'Residential', 'Loose furniture', 19, true),
('chairs', 'Residential', 'Chairs', 20, true),
('stools', 'Residential', 'Stools', 21, true);

create table public.dms_items (
 id text primary key, category_id text not null references public.dms_categories(id), title text not null,
 position integer not null, published boolean not null default false
);
alter table public.dms_items enable row level security;
revoke all on public.dms_items from public, anon, authenticated;
grant select on public.dms_items to anon, authenticated;
create policy read_published on public.dms_items for select to anon, authenticated
 using (published and exists (select 1 from public.dms_categories c where c.id = category_id and c.published));
insert into public.dms_items values
('office-furnishings-reception-desks', 'office-furnishings', 'Reception desks', 0, true),
('office-furnishings-executive-desks', 'office-furnishings', 'Executive desks', 1, true),
('office-furnishings-task-chairs', 'office-furnishings', 'Task chairs', 2, true),
('storage-solutions-filing-cabinets', 'storage-solutions', 'Filing cabinets', 0, true),
('storage-solutions-personal-lockers', 'storage-solutions', 'Personal lockers', 1, true),
('storage-solutions-credenzas', 'storage-solutions', 'Credenzas', 2, true),
('workstations-bench-desks', 'workstations', 'Bench desks', 0, true),
('workstations-height-adjustable-desks', 'workstations', 'Height-adjustable desks', 1, true),
('workstations-partitioned-desks', 'workstations', 'Partitioned desks', 2, true),
('lounge-spaces-lounge-chairs', 'lounge-spaces', 'Lounge chairs', 0, true),
('lounge-spaces-modular-sofas', 'lounge-spaces', 'Modular sofas', 1, true),
('cafeterias-café-tables', 'cafeterias', 'Café tables', 0, true),
('cafeterias-counter-stools', 'cafeterias', 'Counter stools', 1, true),
('conference-rooms-conference-tables', 'conference-rooms', 'Conference tables', 0, true),
('conference-rooms-meeting-chairs', 'conference-rooms', 'Meeting chairs', 1, true),
('boardrooms-boardroom-tables', 'boardrooms', 'Boardroom tables', 0, true),
('boardrooms-executive-chairs', 'boardrooms', 'Executive chairs', 1, true),
('complete-workspace-customisation-bespoke-joinery', 'complete-workspace-customisation', 'Bespoke joinery', 0, true),
('complete-workspace-customisation-acoustic-partitions', 'complete-workspace-customisation', 'Acoustic partitions', 1, true),
('kitchens-modular-kitchens', 'kitchens', 'Modular kitchens', 0, true),
('kitchens-kitchen-islands', 'kitchens', 'Kitchen islands', 1, true),
('wardrobes-sliding-wardrobes', 'wardrobes', 'Sliding wardrobes', 0, true),
('wardrobes-hinged-wardrobes', 'wardrobes', 'Hinged wardrobes', 1, true),
('grocery-units-pull-out-pantries', 'grocery-units', 'Pull-out pantries', 0, true),
('grocery-units-tall-cabinets', 'grocery-units', 'Tall cabinets', 1, true),
('tv-units-floating-consoles', 'tv-units', 'Floating consoles', 0, true),
('tv-units-media-walls', 'tv-units', 'Media walls', 1, true),
('sit-out-furniture-balcony-chairs', 'sit-out-furniture', 'Balcony chairs', 0, true),
('sit-out-furniture-outdoor-tables', 'sit-out-furniture', 'Outdoor tables', 1, true),
('dining-sets-four-seater-sets', 'dining-sets', 'Four-seater sets', 0, true),
('dining-sets-six-seater-sets', 'dining-sets', 'Six-seater sets', 1, true),
('pooja-units-wall-mounted-shrines', 'pooja-units', 'Wall-mounted shrines', 0, true),
('pooja-units-prayer-cabinets', 'pooja-units', 'Prayer cabinets', 1, true),
('living-rooms-sectional-sofas', 'living-rooms', 'Sectional sofas', 0, true),
('living-rooms-coffee-tables', 'living-rooms', 'Coffee tables', 1, true),
('foyer-units-shoe-cabinets', 'foyer-units', 'Shoe cabinets', 0, true),
('foyer-units-entry-consoles', 'foyer-units', 'Entry consoles', 1, true),
('study-units-writing-desks', 'study-units', 'Writing desks', 0, true),
('study-units-bookcases', 'study-units', 'Bookcases', 1, true),
('home-theatres-recliners', 'home-theatres', 'Recliners', 0, true),
('home-theatres-media-cabinets', 'home-theatres', 'Media cabinets', 1, true),
('loose-furniture-side-tables', 'loose-furniture', 'Side tables', 0, true),
('loose-furniture-ottomans', 'loose-furniture', 'Ottomans', 1, true),
('chairs-armchairs', 'chairs', 'Armchairs', 0, true),
('chairs-dining-chairs', 'chairs', 'Dining chairs', 1, true),
('stools-bar-stools', 'stools', 'Bar stools', 0, true),
('stools-footstools', 'stools', 'Footstools', 1, true);
create index dms_items_category_position_idx on public.dms_items(category_id, position);
