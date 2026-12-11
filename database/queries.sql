-- CampusStore SQL exercises (Assignment 7). Read-only except Query 7 (one targeted UPDATE).

-- 1) All categories and all products
select * from public.category order by id;
select * from public.products order by id;

-- 2) Products of one selected category (category resolved by name, not by a guessed id)
select p.id, p.name, p.price, p.quantity
from public.products p
where p.category_id = (select id from public.category where name = 'Study Gear')
order by p.id;

-- 3) Case-insensitive partial name search
select id, name, price from public.products where name ilike '%pen%' order by name;

-- 4a) Products priced below Rs.100        4b) All products by ascending price
select id, name, price from public.products where price < 100 order by price asc, name asc;
select id, name, price from public.products order by price asc, name asc;

-- 5) Products joined to their category names
select p.id, p.name as product, c.name as category, p.price
from public.products p
join public.category c on c.id = p.category_id
order by c.name, p.name;

-- 6) Product count per category, INCLUDING categories with no products (LEFT JOIN keeps them with count 0)
select c.name as category, count(p.id) as product_count
from public.category c
left join public.products p on p.category_id = c.id
group by c.id, c.name
order by c.id;

-- 7) Targeted UPDATE of ONE product's image URL (WHERE on the unique-by-name product), then verify only that row changed
update public.products
set image = 'https://picsum.photos/seed/campus-lamp-v2/300/200'
where name = 'Rechargeable LED Desk Lamp';

select id, name, image from public.products where name = 'Rechargeable LED Desk Lamp';
select count(*) as rows_with_v2_image from public.products where image like '%campus-lamp-v2%';   -- expect 1
