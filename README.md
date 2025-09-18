# Itenerator - The Present Traveler

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Live%20Demo-blue)](https://qxaminer.github.io/itenerator-app/)
[![Accessibility](https://img.shields.io/badge/Accessibility-WCAG%202.1%20AA-green)](https://www.w3.org/WAI/WCAG21/AA/)

A mindful travel app prototype that helps travelers stay present while discovering serendipitous moments during their journey. Built with modern web technologies and designed for thoughtful explorers who want to balance spontaneity with intentional travel.

## 🌟 Features

### Core Functionality
- **Mindful Discovery**: Uncover hidden gems aligned with your interests without overwhelming your present moment
- **Thoughtful Choices**: Make intentional time decisions with clear trade-offs - stay present, not anxious
- **Offline Peace**: Works in remote areas so you can disconnect from everything except your journey
- **Interactive Route Planning**: Plan your journey with personalized interests and travel style preferences
- **Real-time Rebalancing**: Adjust your itinerary on-the-go with intelligent suggestions

### Technical Features
- **Progressive Web App (PWA)**: Installable and works offline
- **Responsive Design**: Optimized for mobile, tablet, and desktop devices
- **Accessibility First**: WCAG 2.1 AA compliant with screen reader support
- **Modern CSS**: Uses CSS Grid, Flexbox, and custom properties
- **Vanilla JavaScript**: No framework dependencies for optimal performance
- **Touch-Friendly**: Designed for mobile-first interaction

## 🚀 Live Demo

**[View Live Demo →](https://qxaminer.github.io/itenerator-app/)**

Experience the app prototype with interactive screens:
1. **Landing Page**: Introduction and feature overview
2. **Onboarding**: Trip planning with personalized preferences
3. **Route Overview**: Interactive map and itinerary display
4. **Discovery Alert**: Real-time location-based suggestions
5. **Rebalancing**: Intelligent itinerary adjustment options

## 🛠️ Technologies Used

- **HTML5**: Semantic markup with accessibility features
- **CSS3**: Modern styling with custom properties and responsive design
- **JavaScript (ES6+)**: Vanilla JS with modern features
- **CSS Grid & Flexbox**: Advanced layout techniques
- **Web APIs**: Service Worker, Performance API, Intersection Observer
- **PWA Features**: Web App Manifest, Service Worker for offline support

## 📱 Browser Support

- **Chrome**: 88+ (Recommended)
- **Firefox**: 85+
- **Safari**: 14+
- **Edge**: 88+
- **Mobile**: iOS Safari 14+, Chrome Mobile 88+

## 🏗️ Installation & Setup

### Prerequisites
- Modern web browser
- Web server (for local development)
- Git (for cloning the repository)

### Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/qxaminer/itenerator-app.git
   cd itenerator-app
   ```

2. **Serve the application**
   
   Using Python 3:
   ```bash
   python -m http.server 8000
   ```
   
   Using Node.js (with `http-server`):
   ```bash
   npx http-server -p 8000
   ```
   
   Using PHP:
   ```bash
   php -S localhost:8000
   ```

3. **Open in browser**
   ```
   http://localhost:8000
   ```

### GitHub Pages Deployment

This project is configured for GitHub Pages deployment:

1. **Fork this repository**
2. **Enable GitHub Pages** in repository settings
3. **Select source**: Deploy from `main` branch
4. **Access your deployment** at: `https://yourusername.github.io/itenerator-app/`

## 📁 Project Structure

```
itenerator-app/
├── index.html              # Main application file
├── assets/
│   ├── css/
│   │   └── styles.css      # Main stylesheet with responsive design
│   ├── js/
│   │   └── app.js          # Application JavaScript
│   ├── images/             # Project images and assets
│   └── fonts/              # Custom fonts (if needed)
├── README.md               # This file
├── LICENSE                 # MIT License
└── .gitignore             # Git ignore rules
```

## 🎯 Usage Guide

### Navigation
- **Demo Navigation**: Use the floating navigation panel to jump between screens
- **App Navigation**: Use the bottom tab bar to navigate within the app experience
- **Keyboard Support**: Full keyboard navigation with Tab, Enter, and Space keys

### Core Workflows

1. **Trip Planning**
   - Enter start and end locations
   - Select travel dates
   - Choose interests (tags)
   - Adjust travel style (structured ↔ spontaneous)

2. **Route Discovery**
   - View generated route on interactive map
   - See daily itinerary with interest-based suggestions
   - Start your journey to begin real-time discovery

3. **Moment Decision Making**
   - Receive location-based discovery alerts
   - Choose time commitment (15 min, 45 min, 2+ hours)
   - Get intelligent rebalancing suggestions

4. **Itinerary Rebalancing**
   - Select preferred trade-offs when extending stays
   - Maintain sunset views vs. activity preferences
   - Optimize for both experiences and time constraints

### Accessibility Features

- **Screen Reader Support**: Full ARIA labels and semantic markup
- **Keyboard Navigation**: Complete app functionality without mouse
- **High Contrast**: Supports high contrast mode
- **Reduced Motion**: Respects user's motion preferences
- **Focus Management**: Clear focus indicators and logical tab order

## 🔧 Customization

### Styling
The app uses CSS custom properties for easy theming:

```css
:root {
  --primary-color: #2563eb;
  --secondary-color: #6366f1;
  --accent-color: #f59e0b;
  /* ... more variables */
}
```

### Content
- **Interests**: Modify the interests tags in the onboarding screen
- **Locations**: Update default locations and route suggestions
- **Features**: Add or modify feature cards on the landing page

### Functionality
- **Timer**: Adjust countdown duration in `app.js`
- **Choices**: Modify rebalancing options and logic
- **Analytics**: Integrate with your preferred analytics service

## 🧪 Development

### Local Development Setup

1. **Install development dependencies** (optional)
   ```bash
   npm install -g live-server
   live-server --port=8000
   ```

2. **Enable browser dev tools**
   - Open Chrome DevTools
   - Enable mobile device simulation
   - Test responsive breakpoints

### Code Quality

- **HTML**: Validated with W3C Markup Validator
- **CSS**: Uses modern standards and best practices
- **JavaScript**: ES6+ features with error handling
- **Accessibility**: WCAG 2.1 AA compliance

### Performance Optimization

- **Critical CSS**: Inlined for faster loading
- **Image Optimization**: Compressed assets
- **JavaScript**: Minified for production
- **Caching**: Service Worker for offline support

## 🤝 Contributing

We welcome contributions! Please follow these guidelines:

### Getting Started
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Test thoroughly across different devices and browsers
5. Commit with descriptive messages (`git commit -m 'Add amazing feature'`)
6. Push to your branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

### Contribution Guidelines

- **Code Style**: Follow existing patterns and conventions
- **Accessibility**: Maintain WCAG 2.1 AA compliance
- **Testing**: Test on multiple browsers and devices
- **Documentation**: Update README and code comments as needed
- **Mobile First**: Ensure responsive design works on all screen sizes

### Areas for Contribution

- 🌍 **Internationalization**: Multi-language support
- 🎨 **Themes**: Dark mode and custom themes
- 📍 **Integrations**: Real mapping APIs and location services
- 🔔 **Notifications**: Push notifications for discoveries
- 📊 **Analytics**: Enhanced user behavior tracking
- ♿ **Accessibility**: Additional accessibility improvements

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Design Inspiration**: Modern travel apps and mindfulness practices
- **Color Palette**: Tailwind CSS color system
- **Typography**: System font stack for optimal performance
- **Icons**: Unicode emojis for universal compatibility
- **Accessibility**: WCAG guidelines and best practices

## 📞 Support & Contact

- **Issues**: [GitHub Issues](https://github.com/qxaminer/itenerator-app/issues)
- **Discussions**: [GitHub Discussions](https://github.com/qxaminer/itenerator-app/discussions)
- **Email**: [overtgreen@gmail.com](mailto:overtgreen@gmail.com)
- **Portfolio**: [qxaminer.github.io](https://qxaminer.github.io)

## 🚀 Future Roadmap

### Phase 1: Core Features
- [x] Interactive prototype with all screens
- [x] Responsive design across all devices
- [x] Accessibility compliance
- [ ] Real-time location integration
- [ ] Offline map functionality

### Phase 2: Enhanced Experience
- [ ] User accounts and trip saving
- [ ] Social features and trip sharing
- [ ] Advanced AI recommendations
- [ ] Integration with travel APIs
- [ ] Push notifications

### Phase 3: Platform Expansion
- [ ] Native mobile apps (iOS/Android)
- [ ] Desktop application
- [ ] Travel community features
- [ ] Marketplace integrations
- [ ] Advanced analytics dashboard

---

**Built with ❤️ for mindful travelers**

*"The journey is the destination" - Dan Eldon*

