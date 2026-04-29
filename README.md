# 🍫 Whisk & Blend — Website

A premium, fully responsive website for **Whisk & Blend**, a homemade brownies & brownie cakes business based in Chennai, India.

**Built with:** Next.js 14 · Tailwind CSS · Framer Motion

---

## 📁 Folder Structure

```
website/
├── public/
│   └── images/          # Add your own product photos here
├── src/
│   ├── app/
│   │   ├── globals.css  # Global styles, animations, utility classes
│   │   ├── layout.js    # Root layout with SEO metadata + fonts
│   │   └── page.js      # Main page — assembles all sections
│   └── components/
│       ├── Navbar.jsx          # Sticky nav with scroll-driven bg transition
│       ├── Hero.jsx            # Full-screen hero with Framer Motion animations
│       ├── PreOrderBanner.jsx  # Animated marquee "pre-orders open" banner
│       ├── About.jsx           # Brand story + feature grid
│       ├── Menu.jsx            # Product cards with category filter + hover FX
│       ├── Testimonials.jsx    # Customer reviews grid
│       ├── PreOrderForm.jsx    # Order form + WhatsApp integration
│       ├── Contact.jsx         # Contact info cards
│       └── Footer.jsx          # Footer with nav + social links
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## ⚡ Quick Start (Local Development)

### Prerequisites
- **Node.js** v18+ ([download](https://nodejs.org))
- **npm** or **yarn** or **pnpm**

### Steps

```bash
# 1. Navigate into the website folder
cd website

# 2. Install dependencies
npm install

# 3. Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔧 Personalisation Checklist

Before going live, update the following in the source files:

### 1. WhatsApp Number
In **`src/components/PreOrderForm.jsx`** and **`src/components/Contact.jsx`**:
```js
const WHATSAPP_NUMBER = '919XXXXXXXXX'; // Replace with your number (country code + number, no spaces)
// Example: '919876543210' for +91 98765 43210
```

### 2. Instagram Handle
In **`src/components/Contact.jsx`** and **`src/components/Footer.jsx`**:
```js
const INSTAGRAM_URL = 'https://instagram.com/YOUR_HANDLE';
```

### 3. Email Address
In **`src/components/Contact.jsx`**:
```js
href: 'mailto:YOUR_EMAIL@domain.com'
```

### 4. Product Menu & Prices
In **`src/components/Menu.jsx`** — edit the `PRODUCTS` array to match your real offerings.

### 5. Testimonials
In **`src/components/Testimonials.jsx`** — update the `REVIEWS` array with real customer reviews.

### 6. SEO Metadata
In **`src/app/layout.js`** — update `canonical` URL and social image once hosted.

### 7. Business Hours & Delivery Areas
In **`src/components/Contact.jsx`** — update hours and locality list.

---

## 🚀 Deploy to Vercel (Free Hosting)

Vercel is the recommended deployment platform for Next.js.

### Option A — Via Vercel CLI (Fastest)

```bash
# 1. Install Vercel CLI globally
npm install -g vercel

# 2. Inside the website folder
cd website

# 3. Deploy
vercel

# Follow the prompts:
# - Link to existing project? No
# - What's your project name? whisk-and-blend
# - Which directory is your code in? ./
# - Detected Next.js — continue? Yes
```

Your site will be live at `https://whisk-and-blend.vercel.app` (or similar).

### Option B — Via GitHub (Recommended for ongoing updates)

1. Push this `website/` folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → **New Project**.
3. Import your GitHub repo.
4. Set **Root Directory** to `website` (if you pushed the entire parent folder).
5. Click **Deploy** — done!

Every `git push` to `main` will auto-deploy your latest changes.

---

## 🌐 Custom Domain (Optional)

1. In Vercel dashboard → **Settings → Domains**.
2. Add your domain (e.g., `whiskandblendbakes.com`).
3. Update your domain registrar's DNS records as instructed by Vercel.
4. Update `canonical` in `src/app/layout.js` to your real domain.

---

## 📸 Adding Real Product Photos

Replace the Unsplash image URLs in `src/components/Menu.jsx` and `src/components/Hero.jsx` with your own:

**Option A — Local files:**
```
Place images in: public/images/
Reference as:    /images/your-photo.jpg
```

**Option B — Keep using Unsplash:**
Just swap the `?w=600&q=80` URLs with your preferred images. The domain is already allowlisted in `next.config.js`.

---

## 🛠 Tech Stack

| Tool | Purpose |
|------|---------|
| Next.js 14 (App Router) | React framework, SSR, routing |
| Tailwind CSS | Utility-first styling |
| Framer Motion | Smooth animations & transitions |
| next/font | Optimised Google Fonts (Playfair Display, Inter) |
| next/image | Lazy-loaded, optimised images |

---

## 📞 Support

If you need help customising this site, reach out via WhatsApp or email configured in the Contact section!

Made with 🍫 for **Whisk & Blend**, Chennai.
