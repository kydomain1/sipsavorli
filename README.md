# SipSavorly - Lifestyle Blog Website

A beautiful, comprehensive lifestyle blog website featuring soft Morandi color scheme with sweet and warm design aesthetics.

## 🌟 Features

### Categories (6 Main Categories)
- **Fashion & Accessories** - Latest trends and style guides
- **Health & Beauty** - Skincare, wellness, and beauty tips
- **Home & Garden** - Interior design and gardening inspiration
- **Travel & Accommodation** - Travel guides and destination reviews
- **Finance & Insurance** - Financial advice and tips
- **Food & Beverage** - Culinary experiences and recipes

### Functionality
- ✨ Category filtering system
- 🔍 Real-time search functionality
- 📄 Pagination for article listings
- 📱 Fully responsive mobile design
- 🎨 Smooth animations and transitions
- 📝 Individual article detail pages with products
- 📧 Contact form with validation
- 👥 About page with team information
- 🔗 Social media integration

### Content
- 5 comprehensive blog articles (January - August 2025)
- Each article includes:
  - High-quality images (< 5 per article)
  - Detailed product recommendations
  - Professional content layout
  - Share functionality

## 🎨 Design Features

### Color Palette (Morandi Colors)
- Primary: Dusty Rose (#d4a5a5)
- Secondary: Lavender Gray (#b4a5c7)
- Accent: Sage Green (#a5c7b4)
- Background: Warm White (#faf8f5)
- Soft shadows and rounded corners throughout

### Visual Style
- Low saturation colors
- Rounded corners (border-radius)
- Soft, comfortable aesthetics
- Friendly and warm atmosphere
- Smooth hover effects and transitions

## 📁 File Structure

```
SipSavorly/
├── index.html              # Main homepage
├── article.html            # Article detail page template
├── about.html              # About us page
├── contact.html            # Contact page
├── styles.css              # Main stylesheet with Morandi colors
├── article-style.css       # Article page specific styles
├── pages-style.css         # About & Contact page styles
├── script.js               # Main JavaScript functionality
├── article-script.js       # Article page functionality
├── articles-data.js        # Blog articles content and data
└── README.md               # Project documentation
```

## 🚀 Getting Started

### Installation
1. Clone or download this repository
2. Open `index.html` in a web browser
3. No build process or dependencies required!

### Local Development
Simply open the HTML files directly in your browser or use a local server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (http-server)
npx http-server

# Using PHP
php -S localhost:8000
```

Then navigate to `http://localhost:8000`

## 📱 Pages Overview

### Homepage (index.html)
- Hero section with welcome message
- 6 category cards with icons
- Search bar and filter buttons
- Article grid with pagination
- Footer with social links

### Article Page (article.html)
- Full article content with images
- Product recommendation cards
- Share buttons (Facebook, Twitter, Pinterest)
- Related articles section

### About Page (about.html)
- Mission statement
- Core values (4 value cards)
- Team member profiles (5 members)
- Call-to-action section

### Contact Page (contact.html)
- Contact information
- Contact form with validation
- Social media links
- FAQ section

## 🔧 Customization

### Adding New Articles
Edit `articles-data.js` and add new article objects:

```javascript
{
    id: 6,
    title: "Your Article Title",
    category: "fashion", // or beauty, home, travel, finance, food
    date: "Month Day, 2025",
    author: "Author Name",
    image: "image-url",
    excerpt: "Brief description",
    content: `Full HTML content here...`
}
```

### Changing Colors
Edit CSS variables in `styles.css`:

```css
:root {
    --primary-color: #d4a5a5;
    --secondary-color: #b4a5c7;
    --accent-color: #a5c7b4;
    /* ... */
}
```

### Modifying Categories
Update both the HTML category cards and the filter functionality in `script.js`

## 📊 Articles Included

1. **Top 10 Spring Fashion Trends for 2025** (March 2025)
   - Fashion & Accessories category
   - 3 product recommendations

2. **The Ultimate Guide to Natural Skincare Routine** (February 2025)
   - Health & Beauty category
   - 3 product recommendations

3. **Transform Your Garden into a Spring Paradise** (April 2025)
   - Home & Garden category
   - 3 product recommendations

4. **Hidden Gems: 10 Underrated Travel Destinations** (January 2025)
   - Travel & Accommodation category
   - 3 product recommendations

5. **Artisan Coffee Guide: From Bean to Perfect Cup** (August 2025)
   - Food & Beverage category
   - 3 product recommendations

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with animations
- **Vanilla JavaScript** - No frameworks required
- **Font Awesome 6.4.0** - Icons
- **Unsplash Images** - High-quality photography

## ✨ Key Features Implemented

- ✅ 6 category classification system
- ✅ Search functionality with debouncing
- ✅ Category filtering
- ✅ Pagination (6 articles per page)
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Smooth animations and transitions
- ✅ Article detail pages
- ✅ Product recommendation cards
- ✅ Contact form
- ✅ About page with team
- ✅ Social media integration
- ✅ Share functionality
- ✅ Morandi color scheme
- ✅ Soft, sweet design aesthetics

## 🚀 Performance & SEO

### Optimizations Implemented
- ✅ Meta tags (description, keywords, author)
- ✅ Open Graph tags (Facebook, Twitter)
- ✅ Structured data (JSON-LD)
- ✅ Sitemap.xml and robots.txt
- ✅ PWA support (manifest.json)
- ✅ Resource preconnect
- ✅ Browser caching (.htaccess)
- ✅ Security headers
- ✅ Gzip compression
- ✅ Mobile-first responsive design
- ✅ Lazy loading ready

### SEO Files
- `robots.txt` - Search engine crawler instructions
- `sitemap.xml` - Complete site map for all pages
- `.htaccess` - Server configuration for performance
- `manifest.json` - PWA configuration

### Tools
- `image-checker.html` - Test all image links for broken URLs
- `OPTIMIZATION-REPORT.md` - Detailed optimization report

## 📊 Website Statistics

- **Total Pages**: 4 main pages + 5 article detail pages
- **Total Images**: 35 high-quality images from Unsplash
- **Categories**: 6 lifestyle categories
- **Articles**: 5 comprehensive articles (Jan-Aug 2025)
- **Products Featured**: 15 product recommendations
- **Load Time**: Optimized for fast loading
- **Mobile Score**: Fully responsive

## 🎯 Browser Compatibility

- Chrome (latest) ✅
- Firefox (latest) ✅
- Safari (latest) ✅
- Edge (latest) ✅
- Mobile browsers ✅

## 📄 License

This project is created for demonstration purposes. Images are sourced from Unsplash and are subject to their license terms.

## 🤝 Contributing

Feel free to fork this project and customize it for your needs!

## 📞 Support

For issues or questions, please visit the contact page or open an issue on the repository.

---

**Created with ❤️ using soft Morandi colors and sweet design principles**

**Version**: 1.0  
**Status**: ✅ Production Ready  
**Last Updated**: January 26, 2025

