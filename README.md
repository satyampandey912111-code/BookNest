# BookNest — Curated Online Bookstore

**BookNest** is a polished, editorial-grade online bookstore built purely with **HTML5**, **CSS3**, **Vanilla JavaScript**, and **LocalStorage**. Designed around warm ivory surfaces, deep navy typography, and subtle champagne gold accents, it delivers a responsive e-commerce browsing, wishlist, cart, and demo checkout experience with zero external frameworks or backend dependencies.

---

## Features

- **Editorial Storefront**
  - Dismissible announcement bar and sticky navigation header
  - Custom book-inspired SVG logo, expandable search bar, light/dark mode toggle, wishlist counter, live cart counter, and mobile hamburger drawer
  - Hero showcase (*"Stories Worth Keeping."*) with bespoke hardcover artwork and quick inspection trigger
  - Bestselling Books, Explore Categories, New Arrivals, Promotional Editorial Banner, Reader Benefits, About BookNest, Newsletter subscription, and responsive Footer
- **18 Curated Books Across 7 Categories**
  - Categories: `Programming`, `Technology`, `Fiction`, `Business`, `Self Development`, `Mystery`, `Science`
  - Custom-designed unique SVG book cover artwork in `assets/images/` for every title
  - Live search by book title or author, category filter pills, and sorting (Popular, Newest, Highest Rated, Price Low–High, Price High–Low)
  - Empty search state with one-click filter reset and subtle loading transitions
- **Book Details Modal**
  - Full cover preview, category tag, star rating and review count, original & discounted prices, publication metadata, Add to Cart, and Wishlist toggle
- **Shopping Cart Drawer (`LocalStorage`)**
  - Add/remove items, increment/decrement quantities, free archival shipping progress bar ($40+ threshold), automatic subtotal/shipping/total calculation, and persistent state
- **Wishlist (`LocalStorage`)**
  - Save and remove favorite books from cards or the details modal, live header counter, dedicated Wishlist section, and persistent storage
- **Demo Checkout Flow**
  - Clearly marked frontend-only demonstration checkout with form validation (name, email, phone, delivery address), live order summary, and generated demo order confirmation receipt
- **Accessibility & UX Polish**
  - Semantic landmarks, keyboard navigation (`Escape` closes active overlays), ARIA attributes, `:focus-visible` outlines, toast notifications, back-to-top button, and `prefers-reduced-motion` support

---

## Project Structure

```text
BookNest/
├── index.html               # Semantic HTML5 storefront, modals, and drawers
├── README.md                # Project documentation and usage guide
├── css/
│   └── style.css            # Editorial CSS3 design system, dark mode, responsive grid
├── js/
│   └── script.js            # Catalog data, filtering, cart, wishlist, checkout & UI state
└── assets/
    └── images/
        ├── hero-featured.svg
        └── cover-01.svg ... cover-18.svg
```

---

## Demo Notice

All checkout and newsletter forms run entirely in the browser for portfolio demonstration purposes.

---

## 🌐 Live Demo

🚀 **[Visit BookNest Website](https://satyampandey912111-code.github.io/BookNest/)**

Explore the live bookstore experience.

---

## How to Run

1. Open the `BookNest` folder in Visual Studio Code.

## How to Run

1. Open the `BookNest` folder in **Visual Studio Code**.
2. Install or enable the **Live Server** extension (by Ritwick Dey).
3. Right-click `index.html` and select **Open with Live Server**.
4. Alternatively, serve the folder using any static HTTP server or open `index.html` directly in a modern browser.

---

## Demo Notice

All checkout and newsletter forms run entirely in the browser for portfolio demonstration purposes. No real payment information is collected, transmitted, or processed.
