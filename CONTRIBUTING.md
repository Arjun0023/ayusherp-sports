# Contributing to Ayush Enterprises

Thank you for your interest in contributing! This document provides guidelines and instructions for contributors.

## 🎯 Quick Start for Contributors

### 1. Setup Your Development Environment

```bash
# Fork and clone the repository
git clone https://github.com/YOUR_USERNAME/ayusherp-sports.git
cd ayusherp-sports

# Install dependencies
npm install

# Run the development server
npm run dev
```

### 2. Pick a Task

Check the [README.md](README.md) for available tasks. Tasks are categorized by priority:
- **High Priority**: Core features needed soon
- **Medium Priority**: Important but not urgent
- **Low Priority**: Nice-to-have features

### 3. Create a Feature Branch

```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/bug-description
```

## 📋 Task Categories

### UI Improvements
Tasks related to visual enhancements, images, and styling.

**Example Tasks:**
- Adding background images
- Implementing product image galleries
- Creating loading skeletons
- Improving mobile responsiveness

### Integration Tasks
Tasks involving third-party services.

**Example Tasks:**
- WhatsApp integration
- Google Maps integration
- Payment gateway integration
- Email service integration

### Feature Development
Tasks for building new features.

**Example Tasks:**
- Contact page creation
- Product detail pages
- Search functionality
- User authentication

### Performance & SEO
Tasks for optimization.

**Example Tasks:**
- Image optimization
- Meta tags implementation
- Sitemap generation
- Code splitting

## 🔧 Development Guidelines

### Code Style

#### TypeScript
```typescript
// ✅ Good: Use proper types
interface Product {
  id: string;
  name: string;
  price: string;
}

// ❌ Bad: Avoid 'any'
const product: any = {};
```

#### React Components
```typescript
// ✅ Good: Functional components with TypeScript
interface Props {
  title: string;
  onClick: () => void;
}

export default function Button({ title, onClick }: Props) {
  return <button onClick={onClick}>{title}</button>;
}

// ❌ Bad: Missing types
export default function Button({ title, onClick }) {
  return <button onClick={onClick}>{title}</button>;
}
```

#### Tailwind CSS
```typescript
// ✅ Good: Use Tailwind classes
<div className="flex items-center justify-between p-4 bg-white shadow-lg">

// ❌ Bad: Inline styles
<div style={{ display: 'flex', padding: '16px' }}>
```

### File Naming Conventions

- **Components**: PascalCase (e.g., `ProductCard.tsx`)
- **Pages**: lowercase (e.g., `page.tsx`, `layout.tsx`)
- **Utilities**: camelCase (e.g., `formatPrice.ts`)
- **Types**: PascalCase (e.g., `Product.ts`, `Category.ts`)

### Folder Structure

```
app/
├── components/          # Reusable UI components
├── api/                # API routes
├── [feature]/          # Feature-specific pages
│   ├── page.tsx       # Main page
│   └── components/    # Feature-specific components
└── utils/             # Utility functions
```

## 🧪 Testing Your Changes

### Manual Testing Checklist

Before submitting a PR, ensure:

- [ ] Code works on desktop (1920x1080)
- [ ] Code works on tablet (768x1024)
- [ ] Code works on mobile (375x667)
- [ ] No console errors or warnings
- [ ] All links work correctly
- [ ] Forms validate properly
- [ ] Images load correctly
- [ ] Admin panel still functions
- [ ] No TypeScript errors (`npm run build`)

### Testing Admin Features

1. Login at `/admin` (admin/admin123)
2. Test CRUD operations:
   - Create a new product/category
   - Edit existing items
   - Delete items
3. Verify data persistence

## 📝 Commit Message Guidelines

Use conventional commits format:

```bash
# Features
git commit -m "feat: add WhatsApp floating button"
git commit -m "feat(contact): create contact page with form"

# Bug Fixes
git commit -m "fix: resolve product image loading issue"
git commit -m "fix(admin): correct category deletion bug"

# Documentation
git commit -m "docs: update README with setup instructions"

# Styling
git commit -m "style: improve mobile navigation menu"

# Refactoring
git commit -m "refactor: extract product card into component"

# Performance
git commit -m "perf: optimize image loading with lazy loading"
```

## 🔄 Pull Request Process

### 1. Before Creating a PR

```bash
# Update your branch with latest main
git checkout main
git pull origin main
git checkout your-feature-branch
git rebase main

# Run build to check for errors
npm run build
```

### 2. Create the PR

- Use a descriptive title
- Reference related issues (#123)
- Describe what you changed and why
- Add screenshots for UI changes
- List any breaking changes

### 3. PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Screenshots (if applicable)
[Add screenshots here]

## Checklist
- [ ] Code follows project style guidelines
- [ ] Self-reviewed the code
- [ ] Tested on multiple screen sizes
- [ ] No console errors
- [ ] Updated documentation if needed

## Related Issues
Closes #123
```

## 🎨 UI/UX Guidelines

### Design Principles

1. **Consistency**: Follow the existing design system
2. **Accessibility**: Ensure WCAG 2.1 AA compliance
3. **Performance**: Optimize images and assets
4. **Mobile-First**: Design for mobile, enhance for desktop

### Color Usage

```css
/* Primary Actions */
background: #e30613; /* Red */

/* Secondary Actions */
background: #000000; /* Black */

/* Text */
color: #1a1a1a; /* Dark Gray */
color: #4a4a4a; /* Medium Gray */

/* Backgrounds */
background: #ffffff; /* White */
background: #f8f8f8; /* Off-white */
```

### Typography

```css
/* Headings */
font-family: 'Rajdhani', sans-serif;
font-weight: 700;
text-transform: uppercase;

/* Body */
font-family: 'Barlow', sans-serif;
font-weight: 400;
```

## 🐛 Reporting Issues

### Bug Reports

Include:
- Clear description of the bug
- Steps to reproduce
- Expected vs actual behavior
- Screenshots/videos if applicable
- Browser and OS information

### Feature Requests

Include:
- Clear description of the feature
- Use case / problem it solves
- Proposed solution (optional)
- Mockups/wireframes (optional)

## 💡 Specific Task Guidelines

### Adding WhatsApp Integration

```typescript
// Example WhatsApp button component
export default function WhatsAppButton() {
  const phoneNumber = "919876543210"; // Format: country code + number
  const message = "Hi, I'm interested in your products!";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  
  return (
    <a 
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-colors"
    >
      {/* WhatsApp Icon */}
    </a>
  );
}
```

### Adding Google Maps

```typescript
// Example Maps integration
<iframe
  src="https://www.google.com/maps/embed?pb=!1m18!..."
  width="100%"
  height="450"
  style={{ border: 0 }}
  allowFullScreen
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
/>
```

### Creating Contact Form

```typescript
// Example contact form with validation
const [formData, setFormData] = useState({
  name: '',
  email: '',
  phone: '',
  message: ''
});

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  // Validation
  if (!formData.email.includes('@')) {
    alert('Invalid email');
    return;
  }
  
  // Submit to API
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData)
  });
  
  if (response.ok) {
    alert('Message sent successfully!');
    setFormData({ name: '', email: '', phone: '', message: '' });
  }
};
```

## 📚 Resources

### Documentation
- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [TypeScript Docs](https://www.typescriptlang.org/docs/)

### Design Resources
- [Heroicons](https://heroicons.com/) - Icons
- [Google Fonts](https://fonts.google.com/) - Typography
- [Unsplash](https://unsplash.com/) - Stock images

## 🤝 Getting Help

- Create an issue for questions
- Check existing issues and PRs
- Review the README and documentation

## 📄 License

By contributing, you agree that your contributions will be licensed under the same license as the project.

---

Thank you for contributing to Ayush Enterprises! 🎉
