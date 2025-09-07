# Instagram Integration Guide for Achara Dublin

## 📸 Adding Real Instagram Images

### Step 1: Download Images from @acharadublin
1. Visit https://www.instagram.com/acharadublin/
2. Save high-quality images of:
   - Food dishes (grilled meats, curries, salads)
   - Restaurant interior shots
   - Behind-the-scenes kitchen moments
   - Plated presentations

### Step 2: Image Naming Convention
Save images in `public/images/` with these names:

**Hero Background:**
- `achara-hero.jpg` - Main hero section background (1920x1080px recommended)

**Instagram Feed Images:**
- `achara-1.jpg` - Featured dish (square format, 800x800px)
- `achara-2.jpg` - Another signature dish 
- `achara-3.jpg` - Restaurant interior
- `achara-4.jpg` - Kitchen/chef preparation
- `achara-5.jpg` - Dessert or drinks
- `achara-6.jpg` - Dining experience

**Additional Images:**
- `achara-about.jpg` - For about section (1200x800px)
- `achara-chef-1.jpg` - Chef portrait
- `achara-chef-2.jpg` - Chef portrait

### Step 3: Image Optimization
Optimize images for web:
- **Format**: JPG for photos, PNG for graphics
- **Size**: Max 500KB per image for fast loading
- **Dimensions**: 
  - Hero: 1920x1080px
  - Instagram grid: 800x800px (square)
  - About/other sections: 1200x800px

### Step 4: Real Instagram API Integration (Optional)

For live Instagram feed updates, you'll need:

1. **Instagram Basic Display API**:
   ```env
   INSTAGRAM_ACCESS_TOKEN=your_access_token
   INSTAGRAM_USER_ID=your_user_id
   ```

2. **Update the InstagramFeed component**:
   ```typescript
   <InstagramFeed 
     accessToken={process.env.INSTAGRAM_ACCESS_TOKEN}
     userId={process.env.INSTAGRAM_USER_ID}
     limit={6}
   />
   ```

3. **API Setup Process**:
   - Create Facebook App
   - Add Instagram Basic Display product
   - Generate access token
   - Configure webhook (optional)

### Step 5: Manual Image Updates

If you prefer manual control (recommended for restaurants):

1. **Regular Updates**: Replace images monthly
2. **Seasonal Menus**: Update hero image for seasonal promotions
3. **Event Photos**: Add special event images
4. **Quality Control**: Curate only the best food photography

## 🎨 Current Image Placeholders

The website currently uses:
- **Fallback SVG graphics** that will be replaced when real images are added
- **Graceful fallbacks** if images fail to load
- **Responsive design** that works with any aspect ratio

## 📱 Instagram Strategy Tips

### Best Images to Use:
- **Food-focused shots** with good lighting
- **Styled plating** that showcases presentation
- **Action shots** of cooking/grilling
- **Warm interior** shots with diners
- **Fresh ingredients** and prep work

### Avoid:
- Blurry or dark images
- Too much text overlay
- Low-resolution photos
- Cluttered backgrounds

## 🔧 Technical Implementation

The Instagram integration includes:

### Features:
- ✅ Responsive grid layout (2 columns mobile, 3 desktop)
- ✅ Hover effects with Instagram icon
- ✅ Direct links to Instagram posts
- ✅ Loading states and error handling
- ✅ Fallback images if Instagram fails
- ✅ Mobile-optimized touch interactions

### Customizable Options:
- Number of posts to display
- Grid layout (columns)
- Image aspect ratios
- Hover animations
- Link behaviors

## 🚀 Next Steps

1. **Immediate**: Add the hero image (`achara-hero.jpg`) for dramatic improvement
2. **Short-term**: Add 6 Instagram grid images for the feed
3. **Long-term**: Set up Instagram API for automatic updates

## 📧 Support

Need help with image optimization or Instagram API setup? The code is structured to make adding real images very straightforward - just drop them in the `public/images/` folder with the correct names!

---

**Current Status**: Placeholder images with real Instagram @acharadublin integration ready