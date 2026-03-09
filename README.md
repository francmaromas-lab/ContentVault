# ContentVault Web App

A modern, offline-first web application for product promotion and creative showcase. Built with HTML5, CSS3, JavaScript, and PHP.

## Features

- **Product Management**: Upload and display digital products with images, descriptions, and links
- **Offline Support**: Works without internet connection, syncs when online
- **User Authentication**: Login and signup system
- **Reports System**: Official reports, computed summaries, and graphical charts
- **Responsive Design**: Works on desktop and mobile devices
- **Progressive Web App**: Installable and works offline

## Requirements

- Web server with PHP support (Apache/Nginx with PHP 7.0+)
- Modern web browser with JavaScript enabled
- For offline features: Service Worker support

## Installation

1. **Clone or Download** the repository to your web server
2. **Set Permissions**: Make sure the `upload/` directory is writable by the web server
   ```bash
   chmod 755 upload/
   ```
3. **Access**: Open `index.html` in your web browser

## Directory Structure

```
/
├── index.html          # Intro page
├── MainPage.html       # Main dashboard
├── Product.html        # Product upload page
├── Reports.html        # Reports and analytics
├── About.html          # About page
├── Contact.html        # Contact page
├── Login.html          # Login page
├── Signup.html         # Signup page
├── style.css           # Main stylesheet
├── script.js           # Main JavaScript
├── nav.js              # Navigation script
├── bubble-control.js   # Animation script
├── service-worker.js   # PWA service worker
├── upload.php          # File upload handler
├── signup.php          # User registration
├── save_user.php       # User login handler
├── fetch_products.php  # Product fetch API
├── data.json           # Product data storage
├── users.json          # User data storage
├── uploads/            # Uploaded files directory
├── capacitor.config.json
├── electron-main.js
├── manifest.json
└── package.json
```

## Usage

1. **Start**: Open `index.html` to begin
2. **Upload Products**: Go to Products page to add new items
3. **View Reports**: Check the Reports page for analytics
4. **Offline Mode**: The app works without internet and syncs automatically

## Deployment

### Web Server
- Upload all files to your PHP-enabled web server
- Ensure `upload/` directory has write permissions
- Access via your domain

### GitHub Pages
⚠️ **Note**: GitHub Pages only supports static sites. This app requires PHP, so it won't work on GitHub Pages. Use a PHP hosting service instead.

### Local Development
```bash
# Using Node.js (static files only, no PHP)
npm install
npm run start:web

# For full functionality, use a local PHP server like XAMPP
```

## Browser Support

- Chrome 70+
- Firefox 65+
- Safari 12+
- Edge 79+

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

© 2025 ContentVault | Powered by Franc

## Troubleshooting

- **Uploads not working**: Check `upload/` directory permissions
- **Offline not working**: Ensure browser supports Service Workers
- **PHP errors**: Check PHP version and server configuration
- **Charts not loading**: Ensure internet connection for Chart.js CDN

## API Endpoints

- `POST /upload.php` - Upload product
- `POST /signup.php` - User registration
- `POST /save_user.php` - User login
- `GET /fetch_products.php` - Get products
- `GET /data.json` - Product data
- `GET /users.json` - User data</content>
<parameter name="filePath">c:\Users\franc\OneDrive\ドキュメント\(ContentVault_Web)Integrated_Web_Page_for_Product_Promotion\README.md