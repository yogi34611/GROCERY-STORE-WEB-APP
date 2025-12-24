# Grocery Delivery Frontend

A modern, aesthetic React-based frontend for a grocery delivery website.

## Features

- **Home Page**: Beautiful hero section with featured products and categories
- **Authentication**: Login and signup forms with modern design
- **Products Page**: Browse all products with category filtering
- **Shopping Cart**: Full cart management with quantity controls
- **Responsive Design**: Works perfectly on all devices
- **Modern UI**: Gradient backgrounds, smooth animations, and intuitive navigation

## Categories

- All Products
- Fruits & Veggies
- Electronics
- Dairy Products
- Snacks & Drinks
- Fashion & Selfcare
- Household Essentials
- Kids
- Trending

## Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

## Backend Integration

The frontend is configured to connect to the backend API at `http://localhost:8080`. Make sure your Spring Boot backend is running before using API-dependent features.

## Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   └── Navbar.css
│   ├── pages/
│   │   ├── Home.js
│   │   ├── Home.css
│   │   ├── Auth.js
│   │   ├── Auth.css
│   │   ├── Products.js
│   │   ├── Products.css
│   │   ├── Cart.js
│   │   └── Cart.css
│   ├── services/
│   │   ├── api.js
│   │   ├── authService.js
│   │   ├── productService.js
│   │   ├── cartService.js
│   │   └── orderService.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
└── package.json
```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Runs the test suite
- `npm eject` - Ejects from Create React App (one-way operation)

## Design Features

- **Color Palette**: Professional green (#10b981) as primary color with complementary gradients
- **Typography**: Inter font family for modern, readable text
- **Animations**: Smooth transitions and hover effects
- **Layout**: Card-based design with proper spacing
- **Navigation**: Horizontal category bar for easy browsing
- **Responsive**: Mobile-first approach with breakpoints at 768px and 968px

## Technologies Used

- React 18
- React Router DOM 6
- Axios for API calls
- CSS3 with custom properties
- Google Fonts (Inter)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT
