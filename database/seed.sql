-- CampusStore seed data (Assignment 7). Safe to re-run: no duplicate rows are created.
-- Image URLs are TEMPORARY placeholder photos (picsum.photos), not real product photos.

-- 1) Categories. ON CONFLICT (name) DO NOTHING keeps the unique name constraint from being violated on a re-run.
insert into public.category (name, image) values
  ('Stationery & Notebooks', 'https://picsum.photos/seed/campus-stationery/320/220'),
  ('Late-Night Snacks',      'https://picsum.photos/seed/campus-snacks/320/220'),
  ('Study Gear',             'https://picsum.photos/seed/campus-studygear/320/220'),
  ('Bottles & Mugs',         'https://picsum.photos/seed/campus-bottles/320/220'),
  ('Room Essentials',        'https://picsum.photos/seed/campus-room/320/220')
on conflict (name) do nothing;

-- 2) Products. category ids are RESOLVED BY NAME (never assumed to be 1,2,3...).
-- The WHERE NOT EXISTS guard makes re-running the batch harmless.
insert into public.products (name, image, quantity, price, category_id)
select v.name, v.image, v.quantity, v.price, c.id
from (values
  ('Ruled Notebook A4, 200 pages',  'https://picsum.photos/seed/campus-notebook/300/200',   '1 notebook',  120.00, 'Stationery & Notebooks'),
  ('Smooth Gel Pens (blue)',        'https://picsum.photos/seed/campus-gelpens/300/200',    'Pack of 5',    60.00, 'Stationery & Notebooks'),
  ('Neon Sticky Notes for Revision','https://picsum.photos/seed/campus-sticky/300/200',     '4 pads',       45.00, 'Stationery & Notebooks'),
  ('Spiral Graph Book',             'https://picsum.photos/seed/campus-graphbook/300/200',  '1 book',       85.00, 'Stationery & Notebooks'),
  ('Hostel Instant Noodles, masala','https://picsum.photos/seed/campus-noodles/300/200',    'Pack of 4',    70.00, 'Late-Night Snacks'),
  ('Roasted Makhana, peri-peri',    'https://picsum.photos/seed/campus-makhana/300/200',    '80 g',         99.00, 'Late-Night Snacks'),
  ('Oats & Honey Granola Bars',     'https://picsum.photos/seed/campus-granola/300/200',    'Box of 6',    149.00, 'Late-Night Snacks'),
  ('Rechargeable LED Desk Lamp',    'https://picsum.photos/seed/campus-lamp/300/200',       '1 lamp',      699.00, 'Study Gear'),
  ('Scientific Calculator',         'https://picsum.photos/seed/campus-calculator/300/200', '1 piece',     549.00, 'Study Gear'),
  ('Foldable Laptop Stand',         'https://picsum.photos/seed/campus-laptopstand/300/200','1 stand',     899.00, 'Study Gear'),
  ('Insulated Steel Bottle',        'https://picsum.photos/seed/campus-steelbottle/300/200','750 ml',      449.00, 'Bottles & Mugs'),
  ('Ceramic Coffee Mug',            'https://picsum.photos/seed/campus-mug/300/200',        '350 ml',      199.00, 'Bottles & Mugs'),
  ('Sipper Bottle with Straw',      'https://picsum.photos/seed/campus-sipper/300/200',     '600 ml',      279.00, 'Bottles & Mugs'),
  ('Clip-on Reading Light',         'https://picsum.photos/seed/campus-readlight/300/200',  '1 light',     329.00, 'Room Essentials'),
  ('Collapsible Laundry Basket',    'https://picsum.photos/seed/campus-laundry/300/200',    '1 basket',    399.00, 'Room Essentials'),
  ('Adhesive Wall Hooks',           'https://picsum.photos/seed/campus-hooks/300/200',      'Pack of 10',   99.00, 'Room Essentials')
) as v(name, image, quantity, price, category_name)
join public.category c on c.name = v.category_name
where not exists (select 1 from public.products p where p.name = v.name);

-- Odd counts for later UI tests: Late-Night Snacks (3), Study Gear (3), Bottles & Mugs (3), Room Essentials (3). Stationery has 4.
-- One more row ("Highlighter Set, 5 colours") was inserted MANUALLY through the Table Editor to practise UI insertion;
-- it is not in this file so that the batch seed and the manual row are never duplicated.
