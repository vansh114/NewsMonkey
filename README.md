# NewsMonkey

## Project Overview

NewsMonkey is a React-based news application that provides users with the latest news updates across various categories. The app fetches real-time news data from the News API and presents it in a user-friendly interface with infinite scrolling functionality. This project is built using Class-based Components in React, utilizing the traditional React component lifecycle methods rather than the newer functional components with hooks approach.

## Features

- Category-based news browsing (General, Business, Entertainment, Health, Science, Sports, Technology)
- Infinite scroll for seamless news consumption
- Responsive design for all device types
- Loading indicators and top loading bar for better user experience
- News article cards with source, author, and publication date information
- Direct links to original news articles
- Clean and intuitive navigation interface

## Folder Structure

```
├── .gitignore            # Git ignore file
├── README.md             # Project documentation
├── package-lock.json     # Dependency lock file
├── package.json          # Project configuration and dependencies
├── public\               # Public assets
│   ├── favicon.ico       # Site favicon
│   ├── index.html        # Main HTML file with Bootstrap CDN links
│   ├── logo192.png       # Logo image
│   ├── logo512.png       # Larger logo image
│   ├── manifest.json     # PWA manifest file
│   └── robots.txt        # Robots file for SEO
├── sampleOutput.json     # Sample API response data
└── src\                  # Source code
    ├── App.css           # Main application styles
    ├── App.js            # Main application component with routing
    ├── App.test.js       # Test file for App component
    ├── Components\       # React components
    │   ├── Navbar.js     # Navigation bar component
    │   ├── News.js       # News component for fetching and displaying articles
    │   ├── NewsItem.js   # Individual news article component
    │   ├── Spinner.js    # Loading spinner component
    │   └── loarding.gif  # Loading animation
    ├── index.css         # Global styles
    ├── index.js          # Application entry point
    ├── logo.svg          # React logo
    ├── reportWebVitals.js # Performance reporting
    └── setupTests.js     # Test configuration
```

## Installation

### Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)
- News API key (get from newsapi.org)

### Steps

#### 1. Clone the repository

```bash
git clone https://github.com/yourusername/newsmonkey.git
cd newsmonkey
```

#### 2. Install dependencies

```bash
npm install
```

#### 3. Create a .env.local file in the root directory and add your News API key

```
REACT_APP_NEWS_API=your_api_key_here
```

#### 4. Start the development server

```bash
npm start
```

#### 5. Open http://localhost:3000 in your browser

## Usage

### Browsing News Categories

Navigate through different news categories using the navigation bar at the top of the application:

- General (Home)
- Business
- Entertainment
- Health
- Science
- Sports
- Technology

### Reading News Articles

Click on "Read More" on any news card to open the full article in a new tab.

### Infinite Scrolling

Simply scroll down to load more news articles automatically.

## Requirements

### Dependencies

- React.js (v19.0.0) - Using Class-based Components
- React DOM (v19.0.0)
- React Router DOM (v7.3.0)
- React Infinite Scroll Component (v6.1.0)
- React Top Loading Bar (v3.0.2)
- Bootstrap 5 (via CDN)

### Component Architecture

This project uses the traditional Class-based Component architecture in React:

- Components extend React.Component
- State management through this.state and this.setState()
- Lifecycle methods like componentDidMount() for data fetching
- Props validation using PropTypes

### Supported Environments

- **Browsers**: Chrome, Firefox, Safari, Edge (latest versions)
- **Node.js**: v14 or higher
- **npm**: v6 or higher

## Environment Variables

The application uses the following environment variables that should be stored in a .env.local file:

```
REACT_APP_NEWS_API=your_news_api_key
```

## Contributing

1. Fork the repository
2. Create your feature branch (git checkout -b feature/amazing-feature)
3. Commit your changes (git commit -m 'Add some amazing feature')
4. Push to the branch (git push origin feature/amazing-feature)
5. Open a Pull Request

## License

This project is open source and available under the MIT License.

## Acknowledgements

- News API for providing the news data
- Create React App for the project setup
- Bootstrap for the UI components
- React Router for navigation
- React Infinite Scroll Component for infinite scrolling functionality
- React Top Loading Bar for the loading indicator
