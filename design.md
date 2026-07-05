# AI Creative Suite - Mobile App Design

## Overview

**AI Creative Suite** is a comprehensive mobile app that empowers users to generate diverse creative content using AI. The app supports photo generation, PDF creation, book writing, website/app code generation, and design assistance. A credit-based monetization system enables sustainable revenue while offering flexible pricing tiers.

---

## Screen List

### Authentication Screens
1. **Login Screen** - OAuth login with Manus authentication
2. **Signup Screen** - User registration and onboarding
3. **Welcome/Onboarding** - First-time user introduction and credit allocation

### Core Navigation (Tab Bar)
1. **Home Screen** - Dashboard with quick access to all generation tools
2. **Create Screen** - Main creation hub with tool selection
3. **Projects Screen** - User's saved projects and history
4. **Account Screen** - User profile, credits, subscription management

### Generation Screens
1. **Photo Generator** - AI image generation with prompts and customization
2. **PDF Creator** - Document creation from text/templates
3. **Book Writer** - Long-form content generation and editing
4. **Code Generator** - Website/app code generation from descriptions
5. **Design Assistant** - Design mockups and UI suggestions

### Monetization Screens
1. **Credits Dashboard** - Display current credits, usage history
2. **Subscription Plans** - Monthly/yearly subscription options
3. **Credit Purchase** - One-time credit purchase options
4. **Payment Confirmation** - Transaction receipt and details

### Settings & Profile
1. **Profile Screen** - User info, avatar, bio
2. **Settings Screen** - Preferences, notifications, privacy
3. **Billing History** - Transaction records and invoices
4. **Help & Support** - FAQ, contact support

---

## Primary Content and Functionality

### Home Screen
- **Content**: Welcome message, credit balance display, quick-action buttons
- **Functionality**:
  - Display current user credits prominently
  - Show recent projects as cards
  - Quick-access buttons to each generation tool
  - "Upgrade" button linking to subscription plans
  - Daily/weekly usage statistics

### Create Screen (Hub)
- **Content**: Grid of generation tool cards (Photo, PDF, Book, Code, Design)
- **Functionality**:
  - Each card shows tool name, icon, and credit cost
  - Tap card to navigate to tool-specific screen
  - Show "Insufficient credits" overlay if user lacks credits
  - Suggest upgrade or credit purchase

### Photo Generator Screen
- **Content**: 
  - Text input for image prompt
  - Style selector (realistic, cartoon, abstract, etc.)
  - Resolution picker (512x512, 768x768, 1024x1024)
  - Generated image preview
  - Save/Download/Share buttons
- **Functionality**:
  - Real-time prompt suggestions
  - Generate image with AI
  - Deduct credits on generation
  - Save to Projects
  - Share to social media or download

### PDF Creator Screen
- **Content**:
  - Template selector (resume, report, invoice, etc.)
  - Text editor for content
  - Preview pane
  - Download button
- **Functionality**:
  - Choose from predefined templates
  - Edit content in real-time
  - Live preview of PDF
  - Generate and download PDF
  - Save template for reuse

### Book Writer Screen
- **Content**:
  - Title and description input
  - Chapter list with editor
  - AI writing assistant suggestions
  - Word count tracker
  - Export options (PDF, EPUB, TXT)
- **Functionality**:
  - Create new book project
  - AI-assisted chapter generation
  - Edit and refine content
  - Track writing progress
  - Export in multiple formats

### Code Generator Screen
- **Content**:
  - Project type selector (website, mobile app, API)
  - Description/requirements input
  - Technology stack selector
  - Code preview
  - Copy/Download code
- **Functionality**:
  - Generate boilerplate code from description
  - Select framework/stack
  - Preview generated code
  - Copy to clipboard or download
  - Save project for later

### Subscription Plans Screen
- **Content**:
  - Three pricing tiers (Starter, Pro, Enterprise)
  - Feature comparison table
  - Monthly/yearly toggle
  - "Subscribe" buttons for each plan
  - Current plan highlight
- **Functionality**:
  - Display plan features and credit allowances
  - Process subscription payment
  - Show billing cycle details
  - Cancel/upgrade subscription

### Credits Dashboard
- **Content**:
  - Current credit balance (large display)
  - Usage breakdown by tool
  - Recent transactions
  - "Buy Credits" and "Upgrade" buttons
- **Functionality**:
  - Show credit balance and expiration
  - Display usage history
  - Link to purchase credits or upgrade
  - Show estimated credits remaining

---

## Key User Flows

### Flow 1: Generate AI Photo
1. User taps "Create" tab
2. Selects "Photo Generator" card
3. Enters image prompt (e.g., "sunset beach with palm trees")
4. Selects style (realistic, cartoon, etc.)
5. Taps "Generate"
6. App deducts credits and calls AI API
7. Image appears in preview
8. User can save, download, or regenerate

### Flow 2: Subscribe to Plan
1. User taps "Account" tab
2. Taps "Upgrade to Pro"
3. Sees subscription plans
4. Selects monthly/yearly
5. Taps "Subscribe"
6. Completes payment
7. Subscription activated, credits added
8. Redirected to home with new credit balance

### Flow 3: Create and Export Book
1. User taps "Create" → "Book Writer"
2. Enters book title and description
3. AI generates chapter outline
4. User edits each chapter
5. Taps "Export"
6. Selects format (PDF, EPUB, TXT)
7. File downloaded to device

### Flow 4: Generate Website Code
1. User taps "Create" → "Code Generator"
2. Selects "Website" project type
3. Enters requirements (e.g., "e-commerce store for coffee shop")
4. Selects tech stack (React, Next.js, etc.)
5. AI generates boilerplate code
6. User previews code
7. Downloads or copies to clipboard
8. Credits deducted

---

## Color Choices

### Brand Colors
- **Primary**: `#6366F1` (Indigo) - Main accent, buttons, highlights
- **Secondary**: `#EC4899` (Pink) - Highlights, CTAs
- **Success**: `#10B981` (Emerald) - Confirmation, success states
- **Warning**: `#F59E0B` (Amber) - Warnings, low credits alert
- **Error**: `#EF4444` (Red) - Errors, destructive actions

### Neutral Colors
- **Background**: `#FFFFFF` (Light mode) / `#0F172A` (Dark mode)
- **Surface**: `#F8FAFC` (Light mode) / `#1E293B` (Dark mode)
- **Foreground**: `#0F172A` (Light mode) / `#F1F5F9` (Dark mode)
- **Muted**: `#64748B` (Light mode) / `#94A3B8` (Dark mode)
- **Border**: `#E2E8F0` (Light mode) / `#334155` (Dark mode)

### Semantic Colors
- **Credits**: `#3B82F6` (Blue) - Credit balance display
- **Premium**: `#D946EF` (Purple) - Premium features
- **Free**: `#6B7280` (Gray) - Free tier

---

## Design Principles

1. **Mobile-First**: All screens optimized for portrait orientation (9:16 aspect ratio)
2. **One-Handed Usage**: Key interactions within thumb reach
3. **iOS-Style**: Follows Apple Human Interface Guidelines
4. **Clear Hierarchy**: Important information (credits, current project) at top
5. **Accessibility**: High contrast, readable fonts, clear touch targets
6. **Feedback**: Visual and haptic feedback on all interactions
7. **Performance**: Fast load times, smooth animations, lazy loading for lists

---

## Data Models

### User
- `id`: Unique identifier
- `name`: Display name
- `email`: Email address
- `avatar`: Avatar URL
- `credits`: Current credit balance
- `subscription`: Active subscription tier (free, starter, pro, enterprise)
- `subscriptionExpiry`: Subscription end date
- `createdAt`: Account creation date

### Project
- `id`: Unique identifier
- `userId`: Owner user ID
- `type`: Project type (photo, pdf, book, code, design)
- `title`: Project title
- `description`: Project description
- `content`: Project content/data
- `status`: Status (draft, completed, archived)
- `creditsUsed`: Credits spent on this project
- `createdAt`: Creation date
- `updatedAt`: Last update date

### Transaction
- `id`: Unique identifier
- `userId`: User ID
- `type`: Transaction type (purchase, subscription, refund)
- `amount`: Credit amount or price
- `description`: Transaction description
- `status`: Status (pending, completed, failed)
- `createdAt`: Transaction date

### Subscription
- `id`: Unique identifier
- `userId`: User ID
- `plan`: Plan tier (starter, pro, enterprise)
- `monthlyCredits`: Credits allocated per month
- `price`: Monthly price in cents
- `billingCycle`: Billing period (monthly, yearly)
- `startDate`: Subscription start date
- `endDate`: Subscription end date
- `autoRenew`: Auto-renewal enabled
- `status`: Status (active, cancelled, expired)

---

## Technical Architecture

### Frontend
- **Framework**: React Native (Expo)
- **State Management**: React Context + AsyncStorage for local data
- **API Communication**: tRPC for server communication
- **Styling**: NativeWind (Tailwind CSS)

### Backend
- **Runtime**: Node.js with Express
- **Database**: MySQL with Drizzle ORM
- **Authentication**: Manus OAuth
- **AI Integration**: Built-in LLM API (no external keys)
- **File Storage**: S3-compatible storage for generated files
- **Payments**: Stripe integration for subscriptions and one-time purchases

### Key Features
- **Credit System**: Deduct credits on each generation
- **Subscription Management**: Monthly/yearly plans with auto-renewal
- **Project Persistence**: Save and retrieve user projects
- **Usage Analytics**: Track credits used per tool
- **Rate Limiting**: Prevent abuse with request throttling

---

## Monetization Strategy

### Free Tier
- 10 credits/month
- Limited to 1 project per tool
- Watermark on generated content

### Starter Plan ($4.99/month)
- 100 credits/month
- Unlimited projects
- No watermarks
- Email support

### Pro Plan ($14.99/month)
- 500 credits/month
- Priority generation
- API access
- Advanced features
- Priority support

### Enterprise Plan ($49.99/month)
- 2000 credits/month
- Custom integrations
- Dedicated account manager
- SLA guarantee

### One-Time Credit Purchases
- 50 credits: $2.99
- 150 credits: $7.99
- 500 credits: $19.99
- 1500 credits: $49.99

---

## Implementation Priorities

1. **Phase 1**: Core UI, authentication, home screen
2. **Phase 2**: Photo generator with basic AI integration
3. **Phase 3**: Credits system and basic monetization
4. **Phase 4**: Additional generators (PDF, Book, Code)
5. **Phase 5**: Subscription management and advanced features
6. **Phase 6**: Analytics, polish, and optimization
