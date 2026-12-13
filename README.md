# The Bay View

A static restaurant website (HTML, CSS, a little JavaScript).

## Run it

Open `index.html` in a browser.

## Files

- `index.html` - home page
- `drinks.html`, `appetizer.html`, `main.html`, `dessert.html` - menus
- `parties.html` - table booking form
- `catering.html` - catering request form
- `dish.html` - one template for every dish page
- `menu-data.js` - all dishes, prices and descriptions
- `menu.js` - builds the menu and dish pages
- `style.css` - all styling
- `booking.js` - form checks, saves bookings to Supabase
- `supabase-config.js` - project URL and publishable key
- `supabase.sql` - database tables and security rules
- `admin.html`, `admin.js` - admin login to confirm or cancel bookings
- `admin.sql` - admin access rules
- `upgrade.sql` - menu editing, table availability, orders and billing
- `admin-menu.js`, `admin-orders.js` - those admin tabs
- `images/` - photos

## Change the menu

Use the Menu tab on the admin page. `menu-data.js` is only the backup copy shown if the database cannot be reached.

## Bookings

1. In Supabase, open SQL Editor and run `supabase.sql` once.
2. See the bookings in Table Editor.

## Admin

1. In Supabase, add a user under Authentication > Users, and turn off new sign-ups.
2. Put that email into `admin.sql` and run it once in SQL Editor.
3. Open `admin.html` and log in.

## Setup order

Run in Supabase SQL Editor, once each: `supabase.sql`, `admin.sql`, `upgrade.sql`.

## Assumptions

12 tables, 90 minute sittings, last booking 9:30 pm (10:30 pm weekends), 8.875% sales tax.
