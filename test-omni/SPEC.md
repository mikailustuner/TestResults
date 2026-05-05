# omnicod - SaaS Landing Page Specification

## 1. Project Overview
- **Name**: omnicod
- **Type**: SaaS Landing Page (Marketing Site)
- **Tech Stack**: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4
- **Core Functionality**: High-conversion SaaS landing page with features, pricing, testimonials, CTA sections
- **Target Users**: Developers, CTOs, Product Managers seeking development tools

## 2. UI/UX Specification

### Layout Structure
- **Header**: Fixed navigation with logo, nav links, CTA button
- **Hero**: Full-width hero with headline, subheadline, dual CTAs, animated gradient background
- **Logo Cloud**: Trusted by companies section
- **Features**: 3-column grid showcasing core features
- **How It Works**: Step-by-step process (3 steps)
- **Testimonials**: Customer testimonials carousel/grid
- **Pricing**: 3-tier pricing table (Starter, Pro, Enterprise)
- **FAQ**: Expandable accordion
- **CTA Banner**: Final conversion call-to-action
- **Footer**: Multi-column footer with links

### Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

### Visual Design

#### Color Palette
- **Background**: `#0a0a0f` (near black)
- **Surface**: `#12121a` (dark surface)
- **Surface Elevated**: `#1a1a24` (elevated cards)
- **Border**: `#2a2a3a` (subtle borders)
- **Primary**: `#6366f1` (indigo-500)
- **Primary Hover**: `#818cf8` (indigo-400)
- **Accent**: `#22d3ee` (cyan-400)
- **Text Primary**: `#fafafa` (zinc-50)
- **Text Secondary**: `#a1a1aa` (zinc-400)
- **Text Muted**: `#71717a` (zinc-500)
- **Success**: `#22c55e` (green-500)
- **Gradient Start**: `#6366f1`
- **Gradient End**: `#22d3ee`

#### Typography
- **Font Family**: `Outfit` (headings), `Plus Jakarta Sans` (body)
- **Hero H1**: 72px / 800 weight / -2% tracking
- **Section H2**: 48px / 700 weight
- **Section H3**: 24px / 600 weight
- **Body**: 18px / 400 weight / 1.6 line-height
- **Small**: 14px / 400 weight

#### Spacing System
- Section padding: 120px vertical (desktop), 80px (mobile)
- Container max-width: 1280px
- Grid gap: 32px
- Card padding: 32px

#### Visual Effects
- **Glassmorphism**: backdrop-blur-xl with bg-opacity-80
- **Gradients**: Radial gradient orbs in hero background
- **Shadows**: Subtle glow effects on interactive elements
- **Animations**:
  - Fade-in-up on scroll (stagger: 100ms)
  - Hover scale (1.02) with transition
  - Gradient animation on CTA buttons

### Components

#### Navigation
- Logo (left), Nav links (center), CTA button (right)
- Mobile: Hamburger menu with slide-in drawer
- States: Default, scrolled (more opaque background)

#### Hero Section
- Animated gradient orbs (3 orbs, slow movement)
- Badge: "Now in Public Beta" with pill shape
- Headline: Bold, gradient text on keywords
- Subheadline: Secondary text color
- Primary CTA: Filled button with gradient
- Secondary CTA: Outlined button
- Stats row: 3 key metrics

#### Feature Cards
- Icon (24px, cyan color)
- Title (H3)
- Description (body text)
- Hover: Subtle border glow

#### Pricing Cards
- Plan name, price, description
- Feature list with checkmarks
- CTA button (variant per tier)
- "Popular" badge on middle tier
- Hover: Scale effect

#### Testimonial Cards
- Avatar, name, role, company
- Quote text
- Company logo

## 3. Functionality Specification

### Core Features
- Fully responsive layout
- Smooth scroll navigation
- Interactive pricing toggle (monthly/yearly)
- FAQ accordion with expand/collapse
- Mobile navigation drawer
- Scroll-triggered animations

### User Interactions
- Click nav links → Smooth scroll to section
- Click CTA → Link to registration (placeholder #)
- Click pricing toggle → Switch prices
- Click FAQ → Expand/collapse answer
- Hover cards → Subtle scale/glow

### Sections & Content

1. **Hero**
   - Badge: "Now in Public Beta"
   - Headline: "Build Faster with AI-Powered Development"
   - Subheadline: "Omnicod accelerates your workflow with intelligent automation..."
   - CTAs: "Start Free Trial" + "Watch Demo"
   - Stats: "10x Faster", "50K+ Developers", "99.9% Uptime"

2. **Logo Cloud**
   - Text: "Trusted by engineering teams at"
   - 6 company logos (placeholder SVGs)

3. **Features** (6 features)
   - AI Code Generation
   - Real-time Collaboration
   - Smart Debugging
   - Performance Optimization
   - Security Scanning
   - Seamless Deployment

4. **How It Works** (3 steps)
   - Connect your repository
   - AI analyzes your code
   - Deploy in minutes

5. **Testimonials** (3 testimonials)
   - Real-sounding testimonials from developers

6. **Pricing**
   - Starter: $0/mo - "For individuals"
   - Pro: $29/mo - "For teams" (popular)
   - Enterprise: Custom - "For organizations"

7. **FAQ** (5 questions)
   - Common FAQ items about the product

8. **CTA**
   - "Ready to transform your development workflow?"

9. **Footer**
   - Product, Company, Resources, Legal columns
   - Social links
   - Copyright

## 4. Acceptance Criteria

### Visual Checkpoints
- [ ] Dark theme with indigo/cyan accents visible
- [ ] Hero has animated gradient orbs
- [ ] All text is readable (proper contrast)
- [ ] Responsive on mobile/tablet/desktop
- [ ] Smooth animations on scroll
- [ ] Pricing toggle works

### Functional Checkpoints
- [ ] All nav links scroll to correct sections
- [ ] Mobile menu opens/closes
- [ ] FAQ items expand/collapse
- [ ] Hover states work on interactive elements
- [ ] Page loads without console errors
- [ ] Build completes successfully