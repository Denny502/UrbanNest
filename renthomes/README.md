# RentHomes - Real Estate Rental Platform

A modern, fully-functional real estate rental website built with React. RentHomes provides a comprehensive platform for both tenants looking for rental properties and agents/landlords managing property listings.

## 🏠 Features

### For Tenants/Buyers
- **Property Search & Filtering**: Advanced search with location, price range, and bedroom filters
- **Property Browsing**: Beautiful property cards with detailed information
- **Property Details**: Modal views with comprehensive property information
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices

### For Agents/Landlords
- **Agent Dashboard**: Complete property management interface
- **Property CRUD Operations**: Add, edit, delete, and manage property listings
- **Image Upload**: Upload and preview property images
- **Property Statistics**: View portfolio statistics and performance metrics
- **Form Validation**: Comprehensive form validation with user feedback

### Authentication System
- **Agent Registration**: Secure signup process for property agents
- **Login/Logout**: Session management with localStorage persistence
- **Protected Routes**: Dashboard access restricted to authenticated users

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd renthomes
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
   Navigate to `http://localhost:3000`

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.js       # Navigation header
│   ├── Footer.js       # Site footer with CTA
│   ├── SignupPopup.js  # Authentication modal
│   ├── SearchForm.js   # Property search form
│   ├── PropertyCard.js # Property display card
│   ├── PropertyModal.js# Property details modal
│   ├── PropertyForm.js # Property add/edit form
│   └── PropertyList.js # Property list container
├── pages/              # Main page components
│   ├── Home.js         # Homepage with hero and features
│   ├── RentalListings.js# Property listings page
│   └── AgentDashboard.js# Agent management dashboard
├── utils/              # Utility functions
│   └── localStorage.js # Data persistence utilities
└── App.js              # Main application component
```

## 🎨 Styling

The application uses modern CSS with:
- **Responsive Design**: Mobile-first approach with breakpoints
- **CSS Grid & Flexbox**: Modern layout techniques
- **Smooth Animations**: Hover effects and transitions
- **Professional Color Scheme**: Blue-based palette with accessibility in mind
- **Typography**: Clean, readable font stack

## 💾 Data Management

RentHomes uses localStorage for data persistence, simulating a backend database:

- **Properties**: Stored in `agentProperties` key
- **User Data**: Stored in `agentUser` key  
- **Authentication**: Stored in `isAuthenticated` key

### Sample Data
The application automatically generates sample properties on first load for demonstration purposes.

## 🔧 Key Components

### HomePage (`/`)
- Hero section with search functionality
- Featured properties display
- Feature highlights
- Call-to-action sections

### Rental Listings (`/rentals`)
- Advanced search and filtering
- Sort functionality (price, date, bedrooms)
- Property grid with modal details
- Responsive pagination

### Agent Dashboard (`/agent-dashboard`)
- Property statistics overview
- CRUD operations for properties
- Image upload functionality
- Tabbed interface for organization

### Authentication System
- Modal-based signup/signin
- Form validation
- Session persistence
- Protected route handling

## 📱 Responsive Design

The application is fully responsive with breakpoints at:
- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: 320px - 767px

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

This creates a `build` folder with optimized production files.

### Deployment Options
- **Netlify**: Drag and drop the build folder
- **Vercel**: Connect your GitHub repository
- **GitHub Pages**: Use `gh-pages` package
- **Traditional Hosting**: Upload build folder contents

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm test -- --coverage
```

## 🔍 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📋 TODO / Future Enhancements

- [ ] Backend API integration
- [ ] User authentication with JWT
- [ ] Advanced property filtering (amenities, property type)
- [ ] Map integration for property locations
- [ ] Property image galleries
- [ ] Messaging system between tenants and agents
- [ ] Property comparison feature
- [ ] Saved properties/favorites
- [ ] Email notifications
- [ ] Payment integration
- [ ] Reviews and ratings system

## 🐛 Known Issues

- Image uploads are stored as base64 in localStorage (not suitable for production)
- No real-time data synchronization between users
- Limited to localStorage for data persistence

## 📞 Support

For support, email support@renthomes.com or create an issue in the repository.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Create React App](https://create-react-app.dev/)
- Icons and emojis for visual elements
- Modern CSS techniques for styling
- React Router for navigation
- LocalStorage for data persistence

---

**RentHomes** - Making property rental simple and efficient! 🏡