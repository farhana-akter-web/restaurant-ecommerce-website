# Fork & Flame — Restaurant Food Ordering Website

A complete, premium restaurant food ordering e-commerce website built with
**HTML5, CSS3, Bootstrap 5 and Vanilla JavaScript**. No build tools needed.

## How to run
Unzip the folder and open `index.html` in any modern browser.
(An internet connection is needed for the Bootstrap / icon / font CDNs and the map.
All food photos are included locally in the `images/` folder.)

## Pages
- `index.html` — Homepage with hero slider, categories, best sellers, flash-deal
  countdown, how-it-works, story, features and customer reviews
- `menu.html` — Full menu with live search, category filter, price/rating/veg
  filters and sorting
- `food-details.html?id=19` — Dish details with gallery, portion sizes, add-ons,
  quantity, reviews (post your own) and related dishes
- `cart.html` — Shopping cart with quantity update and promo codes
- `checkout.html` — Checkout with customer details and payment methods
- `track-order.html` — Live order tracking timeline with rider card
- `wishlist.html`, `about.html`, `contact.html` (location, hours, map),
  `login.html`, `register.html`

## Features
- 30 dishes across 10 categories: Breakfast, Lunch, Dinner, Fast Food, Pizza,
  Burger, Biryani, Chicken, Drinks, Desserts
- Add to Cart, Buy Now, slide-out cart drawer, wishlist — saved in localStorage
- Promo codes: `FLAME20` (20% off), `FIRST15` (15%), `TASTY10` (10%)
- Free delivery over $35 with progress bar; 5% tax; $2.99 delivery fee
- Order placement generates an order ID and a tracking page (use the
  "Simulate Next Step" button to demo the delivery stages)
- Login/register demo accounts stored in the browser
- Fully responsive: mobile bottom navigation, tablet and desktop layouts
- Scroll-reveal animations, animated counters, toast notifications, quick view

## Customise
- Menu, prices and categories: edit the `MENU` array in `js/app.js`
- Colours and fonts: edit the CSS variables at the top of `css/style.css`
- Restaurant name, phone, address and hours: search-and-replace in the HTML files

Note: checkout, payment and accounts are front-end demos — connect a backend
and a payment gateway before taking real orders. Sample content throughout.
