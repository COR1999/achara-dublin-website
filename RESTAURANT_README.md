# Achara Restaurant Website

A modern, responsive restaurant website built with Next.js, TypeScript, and Tailwind CSS. Features include online reservations with OpenTable integration, digital menu, about page, contact information, and awards showcase.

## 🚀 Features

### ✅ Completed Features

- **Modern Homepage** with hero section and call-to-action buttons
- **Digital Menu** organized by sections (Starters, Mains, Desserts, Drinks)
- **OpenTable Integration** for instant reservation booking
- **Reservation System** with custom form and OpenTable widget
- **About Page** showcasing restaurant story and values
- **Contact Page** with location, hours, and contact form
- **Awards & Press** section highlighting recognition
- **Responsive Design** optimized for all devices
- **SEO Optimized** with proper metadata and structure

### 🛠 Tech Stack

- **Frontend**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Font**: Inter (Google Fonts)
- **Deployment Ready**: Vercel, Netlify, or any hosting platform

## 📦 Installation & Setup

1. **Clone and navigate to the project**:
   ```bash
   cd restaurant-website
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   - Local: http://localhost:3000
   - Network: http://192.168.0.164:3001

## 🍽️ OpenTable Integration Setup

### Step 1: Get OpenTable Restaurant ID
1. Sign up for OpenTable for Restaurants
2. Complete restaurant setup and verification
3. Get your Restaurant ID (RID) from your OpenTable dashboard

### Step 2: Update Integration
Replace `"your-restaurant-id"` in the following files:

**`src/components/ui/OpenTableWidget.tsx`**:
```typescript
restaurantId="your-actual-restaurant-id"
```

**`src/app/reservations/page.tsx`**:
```typescript
<OpenTableWidget 
  restaurantId="your-actual-restaurant-id"
  theme="standard"
  language="en-IE"
  className="w-full"
/>
```

### Step 3: Customization Options
The OpenTable widget supports various configurations:

- **Theme**: `"standard"` or `"wide"`
- **Language**: `"en-IE"`, `"en-US"`, `"en-GB"`, etc.
- **Custom Styling**: Modify CSS classes in the widget component

### Step 4: Testing
1. Test the widget in development mode
2. Verify reservation flow works correctly
3. Test on mobile devices
4. Confirm email notifications are working

## 📱 Pages Overview

### Homepage (`/`)
- Hero section with background image
- Call-to-action buttons for OpenTable and custom reservations
- Featured menu preview
- About section highlight
- Awards and recognition
- Contact information

### Menu (`/menu`)
- Organized by categories (Starters, Soups, Mains, Desserts, Drinks)
- Dietary indicators (vegetarian, vegan, gluten-free)
- Spice level indicators
- Chef specials highlighting
- Price display
- Responsive grid layout

### Reservations (`/reservations`)
- OpenTable widget integration
- Custom reservation form
- Contact information
- Opening hours
- Important reservation policies

### About (`/about`)
- Restaurant story and mission
- Chef profiles
- Core values
- High-quality imagery
- Call-to-action for reservations

### Contact (`/contact`)
- Contact form
- Location and map placeholder
- Opening hours
- Phone and email
- Transportation information

## 🎨 Customization Guide

### Colors & Branding
Main brand colors defined in Tailwind:
- Primary Yellow: `yellow-400`, `yellow-600`
- Dark Gray: `gray-900`
- Light backgrounds: `gray-50`

### Images
Replace placeholder SVG images with real photos:
- Hero background: Update `backgroundImage` in `HeroSection.tsx`
- About section: Update images in `About.tsx`
- Chef photos: Add to `public/images/` and update paths

### Content
Update restaurant-specific information:
- Restaurant name: Currently "Achara"
- Contact details: Phone, email, address
- Opening hours
- Menu items and prices
- Chef information
- Awards and press quotes

### Menu Management
Edit `src/data/menuData.ts` to:
- Add/remove menu items
- Update prices
- Modify descriptions
- Change dietary indicators
- Add new categories

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect GitHub repo to Vercel
3. Deploy automatically

### Netlify
1. Build the project: `npm run build`
2. Upload `out` folder to Netlify
3. Configure redirects if needed

### Self-hosted
1. Build: `npm run build`
2. Start: `npm start`
3. Use PM2 or similar for production

## 🔧 Environment Variables

Create `.env.local` file for sensitive data:
```env
OPENTABLE_RESTAURANT_ID=your_restaurant_id
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_maps_api_key
CONTACT_FORM_EMAIL_SERVICE=your_email_service_config
```

## 📞 Support & Next Steps

### Immediate Tasks
1. Replace placeholder images with professional food photography
2. Update OpenTable Restaurant ID
3. Add Google Maps integration for contact page
4. Configure contact form email handling
5. Add Instagram feed integration
6. SEO optimization and meta tags

### Future Enhancements
- Online ordering system
- Loyalty program integration
- Event booking system
- Blog/news section
- Multi-language support
- Analytics integration

## 🏆 Features Highlighted

✅ **OpenTable Integration**: Seamless reservation booking
✅ **Responsive Design**: Mobile-first approach
✅ **Modern UI/UX**: Clean, professional design
✅ **Fast Loading**: Next.js optimization
✅ **SEO Ready**: Proper meta tags and structure
✅ **Accessibility**: WCAG compliant components
✅ **TypeScript**: Type-safe development

---

**Built with ❤️ for modern restaurants**

For technical support or customization requests, refer to the Next.js and Tailwind CSS documentation.