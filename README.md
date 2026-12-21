# ShopZone — Modern E-commerce UI

A responsive Amazon-inspired storefront demo built with **HTML, CSS and vanilla JavaScript**. It uses a fictional brand and sample product data.

## Features
- Modern responsive layout for desktop, tablet and mobile
- Search by product name, category and description
- Category filters and price/rating sorting
- Product cards with pricing, discount labels and ratings
- Add to cart, quantity controls, remove item and subtotal
- Cart saved in `localStorage`
- Wishlist toggle, dark mode, demo sign-in dialog and newsletter interaction
- Checkout form with delivery details and Cash on Delivery / simulated UPI / simulated card options
- Order-success confirmation with generated demo order number
- Accessible labels, keyboard Escape handling and empty search state

## Run it
1. Extract the ZIP file.
2. Open the `ShopZone-Modern-Ecommerce` folder in VS Code.
3. Open `index.html` in your browser. For a smoother development workflow, install the **Live Server** extension in VS Code, right-click `index.html`, and choose **Open with Live Server**.

No npm, React or Vite is required. This is a frontend-only demo, so login and newsletter are not connected to a backend. Checkout generates a local demo order confirmation; UPI/card options do not process real payments. Connect a secure backend and payment gateway before accepting real orders. Product photos load from Unsplash and need an internet connection.

## Main files
- `index.html` — page structure
- `style.css` — layout, colors, responsive design and dark mode
- `script.js` — products, filtering, wishlist, cart and UI interactions
