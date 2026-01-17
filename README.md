# Ayush Enterprises - Sports Flooring & Interior Solutions

A modern, responsive e-commerce website for Ayush Enterprises, specializing in premium sports flooring, interior design, and related products.

## 🚀 Tech Stack

- **Framework**: Next.js 16.1.3
- **UI Library**: React 19
- **Styling**: Tailwind CSS v4 + Custom CSS
- **Language**: TypeScript
- **Data Storage**: JSON-based (upgradeable to database)
- **Authentication**: Simple token-based (upgradeable to NextAuth.js)

## 📋 Features

### ✅ Completed Features

- [x] Modern white and red theme inspired by Jerai Fitness
- [x] Responsive navigation with mobile menu
- [x] Hero section with statistics
- [x] Product categories showcase (12 categories)
- [x] Shop page with category filters
- [x] Admin authentication system
- [x] Admin dashboard with statistics
- [x] Product management (CRUD operations)
- [x] Category management (CRUD operations)
- [x] Responsive footer with social links

### 🎯 Upcoming Features & Improvements

## 📝 Contributor Tasks

### High Priority

#### 1. UI Enhancements
- [ ] **Hero Background Image**
  - Add a professional sports flooring background image to the hero section
  - Implement overlay gradient for text readability
  - Ensure responsive image loading (mobile, tablet, desktop)
  - Location: `app/components/Hero.tsx`

- [ ] **Product Images**
  - Add real product images for all 10 sample products
  - Create image upload functionality in admin panel
  - Implement image optimization (Next.js Image component)
  - Add image placeholders for products without images
  - Location: `app/components/ProductCard.tsx`, `app/admin/products/page.tsx`

- [ ] **Category Icons/Images**
  - Replace emoji icons with professional SVG icons or images
  - Add hover effects on category cards
  - Location: `app/components/Categories.tsx`

#### 2. WhatsApp Integration
- [ ] **WhatsApp Chat Button**
  - Add floating WhatsApp button on all pages
  - Implement click-to-chat functionality with pre-filled message
  - Format: `https://wa.me/919876543210?text=Hi, I'm interested in...`
  - Make phone number configurable
  - Location: Create `app/components/WhatsAppButton.tsx`

- [ ] **Product Inquiry via WhatsApp**
  - Add "Inquire on WhatsApp" button on product detail pages
  - Auto-populate message with product name and details
  - Location: `app/shop/[id]/page.tsx` (to be created)

#### 3. Maps Integration
- [ ] **Google Maps Embed**
  - Embed Google Maps in Contact page
  - Add business location marker
  - Implement "Get Directions" button
  - Location: `app/contact/page.tsx` (to be created)

- [ ] **Footer Map Link**
  - Add "View on Google Maps" link in footer
  - Open in new tab with coordinates
  - Location: `app/components/Footer.tsx`

#### 4. Contact Us Section
- [ ] **Contact Page**
  - Create dedicated contact page
  - Add contact form with validation
  - Include business hours, address, phone, email
  - Add map integration
  - Location: Create `app/contact/page.tsx`

- [ ] **Contact Form Backend**
  - Create API route to handle form submissions
  - Implement email notifications (using Nodemailer or similar)
  - Add form validation and error handling
  - Location: Create `app/api/contact/route.ts`

- [ ] **Contact Section on Home Page**
  - Add a contact section before footer on home page
  - Include quick contact form
  - Display contact information
  - Location: `app/page.tsx`

### Medium Priority

#### 5. Product Detail Pages
- [ ] **Individual Product Pages**
  - Create dynamic product detail pages
  - Add image gallery/carousel
  - Include detailed specifications
  - Add "Request Quote" button
  - Implement breadcrumb navigation
  - Location: Create `app/shop/[id]/page.tsx`

#### 6. About Us Page
- [ ] **Company Information**
  - Create About Us page
  - Add company history and mission
  - Include team section (optional)
  - Add certifications/achievements
  - Location: Create `app/about/page.tsx`

#### 7. Search Functionality
- [ ] **Global Search**
  - Implement search bar in navbar
  - Add search results page
  - Enable filtering by category
  - Location: `app/components/Navbar.tsx`, Create `app/search/page.tsx`

#### 8. Image Upload System
- [ ] **Admin Image Upload**
  - Add image upload functionality in admin panel
  - Implement file validation (size, type)
  - Store images in `/public/images/products/`
  - Generate thumbnails for optimization
  - Location: `app/admin/products/page.tsx`

#### 9. SEO Optimization
- [ ] **Meta Tags**
  - Add proper meta tags for all pages
  - Implement Open Graph tags for social sharing
  - Add structured data (JSON-LD) for products
  - Location: All page files

- [ ] **Sitemap & Robots.txt**
  - Generate dynamic sitemap
  - Create robots.txt file
  - Location: `app/sitemap.ts`, `public/robots.txt`

### Low Priority / Nice to Have

#### 10. Performance Optimization
- [ ] **Image Optimization**
  - Implement lazy loading for images
  - Use Next.js Image component everywhere
  - Add blur placeholders

- [ ] **Code Splitting**
  - Optimize bundle size
  - Implement dynamic imports for heavy components

#### 11. Analytics Integration
- [ ] **Google Analytics**
  - Add GA4 tracking
  - Track page views, events, conversions
  - Location: `app/layout.tsx`

#### 12. Newsletter Subscription
- [ ] **Email Subscription**
  - Add newsletter signup form in footer
  - Create API route for subscriptions
  - Integrate with email service (Mailchimp, SendGrid)

#### 13. Testimonials Section
- [ ] **Customer Reviews**
  - Add testimonials section on home page
  - Create admin interface to manage testimonials
  - Include star ratings

#### 14. Blog/News Section
- [ ] **Content Management**
  - Add blog functionality
  - Create admin interface for blog posts
  - Implement categories and tags

#### 15. Multi-language Support
- [ ] **Internationalization**
  - Add Hindi language support
  - Implement language switcher
  - Use next-intl or similar library

## 🛠️ Development Setup

### Prerequisites
- Node.js 20+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd ayusherp-sports

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Admin Access
- URL: http://localhost:3000/admin
- Username: `admin`
- Password: `admin123`

## 📁 Project Structure

```
ayusherp-sports/
├── app/
│   ├── admin/              # Admin panel pages
│   │   ├── page.tsx        # Login
│   │   ├── dashboard/      # Dashboard
│   │   ├── products/       # Product management
│   │   └── categories/     # Category management
│   ├── api/                # API routes
│   │   ├── products/       # Products CRUD
│   │   ├── categories/     # Categories CRUD
│   │   └── auth/           # Authentication
│   ├── components/         # Reusable components
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── Categories.tsx
│   │   ├── Footer.tsx
│   │   └── ProductCard.tsx
│   ├── shop/               # Shop pages
│   │   └── page.tsx        # Product listing
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Home page
├── data/                   # JSON data storage
│   ├── products.json
│   └── categories.json
└── public/                 # Static assets
    └── images/
```

## 🎨 Design System

### Colors
- **Primary Red**: `#e30613`
- **Dark Red**: `#c00510`
- **Black**: `#000000`
- **White**: `#ffffff`
- **Off-white**: `#f8f8f8`
- **Light Gray**: `#f0f0f0`

### Typography
- **Headings**: Rajdhani (Bold, Uppercase)
- **Body**: Barlow (Regular)

## 📝 Contributing Guidelines

### How to Contribute

1. **Pick a Task**
   - Choose a task from the list above
   - Comment on the issue or create one if it doesn't exist
   - Get assigned to avoid duplicate work

2. **Create a Branch**
   ```bash
   git checkout -b feature/task-name
   ```

3. **Make Changes**
   - Follow the existing code style
   - Use TypeScript types
   - Add comments for complex logic
   - Test your changes thoroughly

4. **Commit Guidelines**
   ```bash
   git commit -m "feat: add WhatsApp integration"
   git commit -m "fix: resolve product image loading issue"
   git commit -m "docs: update README with new features"
   ```

5. **Push and Create PR**
   ```bash
   git push origin feature/task-name
   ```
   - Create a Pull Request
   - Describe your changes
   - Link related issues

### Code Style
- Use functional components with hooks
- Follow Next.js 16 best practices
- Use Tailwind CSS classes (avoid inline styles)
- Keep components small and focused
- Add proper TypeScript types

### Testing
- Test on multiple screen sizes (mobile, tablet, desktop)
- Verify admin functionality
- Check API endpoints
- Test form validations

## 🔒 Security Notes

**Important**: The current authentication system is for demonstration only.

For production:
- [ ] Implement proper password hashing (bcrypt)
- [ ] Use environment variables for secrets
- [ ] Add JWT token authentication
- [ ] Implement CSRF protection
- [ ] Add rate limiting
- [ ] Use HTTPS only

## 📞 Contact Information

**Ayush Enterprises**
- Address: 123 Business Street, City, State 12345
- Email: info@ayushenterprises.com
- Phone: +91 1234567890

## 📄 License

[Add your license here]

## 🙏 Acknowledgments

- Design inspiration: [Jerai Fitness](https://www.jeraifitness.com/)
- Icons: Heroicons
- Fonts: Google Fonts (Rajdhani, Barlow)

---

**Note**: This is an active development project. Features and tasks are subject to change. Please check this README regularly for updates.
