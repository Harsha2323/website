# CloudKitchen - Modern Cloud Kitchen Website

A modern, responsive cloud kitchen website built with ReactJS, featuring a beautiful UI, cart functionality, and mobile-first design.

## 🍽️ Features

### Homepage
- **Hero Section**: Full-width background with compelling tagline and call-to-action buttons
- **About Section**: Information about the cloud kitchen concept and specialties
- **Featured Dishes**: Showcase of popular menu items with "Add to Cart" functionality
- **Customer Testimonials**: Social proof with star ratings and customer reviews

### Menu Page
- **Search Functionality**: Filter dishes by name or description
- **Category Filters**: Filter by Appetizers, Main Course, Desserts, Beverages
- **Responsive Grid Layout**: Modern card-based design for menu items
- **Add to Cart**: Seamless integration with shopping cart

### Cart & Checkout
- **Cart Management**: Add, remove, and update item quantities
- **Real-time Total Calculation**: Automatic price updates including delivery fee
- **Checkout Process**: Demo checkout functionality
- **Empty Cart State**: User-friendly empty cart experience

### Design & UX
- **Modern Color Scheme**: Unique green and gold palette
- **Responsive Design**: Fully mobile-friendly with hamburger menu
- **Smooth Animations**: Hover effects and transitions
- **Clean Typography**: Inter font family for excellent readability

## 🛠️ Technology Stack

- **React 18**: Modern React with hooks and functional components
- **React Router**: Client-side routing
- **Context API**: State management for cart functionality
- **CSS3**: Custom CSS with CSS variables and modern features
- **Responsive Design**: Mobile-first approach with CSS Grid and Flexbox

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.js       # Navigation with mobile menu
│   ├── Footer.js       # Footer with contact info
│   ├── FeaturedDish.js # Featured dish cards
│   ├── MenuItemCard.js # Menu item cards
│   ├── CartItem.js     # Cart item display
│   └── TestimonialCard.js # Customer testimonials
├── pages/              # Page components
│   ├── Home.js         # Homepage
│   ├── Menu.js         # Menu page
│   └── Cart.js         # Cart page
├── context/            # React Context
│   └── CartContext.js  # Cart state management
├── data/               # Static data
│   └── menuData.js     # Menu items and categories
└── App.js              # Main app component
```

## 🚀 Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd cloud-kitchen-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the website

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (not recommended)

## 🎨 Customization

### Colors
The website uses CSS custom properties for easy color customization. Edit the `:root` variables in `src/App.css`:

```css
:root {
  --primary-color: #2c5530;    /* Main brand color */
  --secondary-color: #f8b500;  /* Accent color */
  --accent-color: #e74c3c;     /* Call-to-action color */
  /* ... other variables */
}
```

### Menu Items
Update the menu data in `src/data/menuData.js` to add, remove, or modify dishes:

```javascript
export const menuData = [
  {
    id: 1,
    name: "Dish Name",
    category: "Category",
    price: 19.99,
    description: "Dish description",
    image: "image-url",
    featured: true
  },
  // ... more items
];
```

### Content
- Update hero content in `src/pages/Home.js`
- Modify testimonials in the Home component
- Edit footer information in `src/components/Footer.js`

## 📱 Responsive Design

The website is fully responsive and optimized for:
- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px

Key responsive features:
- Hamburger menu on mobile devices
- Responsive grid layouts
- Optimized typography scaling
- Touch-friendly buttons and interactions

## 🔧 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

For support or questions, please contact:
- Email: info@cloudkitchen.com
- Phone: (555) 123-4567

---

**Note**: This is a demo website. The checkout process shows a demo message and no actual payments are processed.
