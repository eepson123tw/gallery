# Aaron's Personal Gallery - 觀察與記錄

## Overview
A vintage analog-style personal gallery website built with Next.js, showcasing Aaron's observations, thoughts, and personal journey. Features Chinese and English content with a masonry layout inspired by vintage photography and personal reflection.

## Tech Stack
- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom vintage color palette
- **Package Manager**: pnpm
- **Image Processing**: Custom API routes for Google Photos integration
- **State Management**: Custom React hooks with useGallery
- **Image Optimization**: Next.js Image component with quality settings

## Project Structure
```
src/
├── app/
│   ├── layout.tsx               # Root layout with Inter font and metadata
│   ├── page.tsx                 # Home page using GridGallery
│   └── api/
│       └── image/
│           └── [...params]/
│               └── route.ts     # Dynamic image proxy for Google Photos
├── components/
│   ├── Gallery/
│   │   └── Lightbox.tsx         # Reusable lightbox component
│   └── GridGallery/
│       └── GridGallery.tsx      # Main masonry gallery with vintage styling
├── hooks/
│   └── useGallery.ts            # Gallery state management hook
├── types/
│   └── gallery.ts               # MediaItem and PersonalInfo types
└── data/
    └── mockData.ts              # Sample images and personal data
```

## Features
- **Vintage Analog Design**: Masonry layout with polaroid-style image frames and rotations
- **Bilingual Content**: Chinese and English text celebrating observation and reflection
- **Google Photos Integration**: Custom API proxy for high-quality image serving
- **Personal Storytelling**: Quote blocks, daily observations, and growth reflections
- **Responsive Masonry**: CSS columns layout adapting to different screen sizes
- **High-Quality Images**: Quality=100 setting with dynamic aspect ratio preservation
- **Interactive Lightbox**: White-framed lightbox with navigation and proper image scaling
- **Custom Color Palette**: Warm vintage colors (#fcfbf7, #2d2a26, #cfb997)

## Development Commands
- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server

## Design Philosophy
Aaron's gallery focuses on **觀察與記錄** (observation and recording):

### Core Themes
- **我喜歡觀察事物如何慢慢成形** - Observing how things gradually take shape
- **記錄被忽略的細節、尚未說完的感受** - Recording overlooked details and unfinished feelings
- **保留思考、困惑與誠實的空間** - Preserving space for thinking, confusion, and honesty

### Visual Design
- **Vintage analog aesthetic** with sepia tones and film grain effects
- **Polaroid-style frames** with subtle rotations and shadows
- **Masonry layout** mimicking a personal photo wall
- **Typography mixing** serif for warmth and mono for precision
- **Chinese calligraphy inspired** spacing and rhythm

## Key Components

### GridGallery
The main gallery component featuring:
- Masonry CSS columns layout (1/2/3 columns responsive)
- Mixed image styles: polaroid frames, simple borders, vintage camera styles
- Quote blocks with Chinese reflective text
- Personal growth and observation sections
- Custom vintage color scheme

### Image API (`/api/image/[...params]`)
- Proxies Google Photos links to extract high-resolution images
- Removes Google Photos size constraints (`=w600-h315-p-k` → `=s0`)
- Serves original quality images with proper headers
- Handles dynamic URL parameters without query string issues

### Lightbox Component
- White-framed presentation matching gallery aesthetic
- Dynamic aspect ratio preservation (supports 3024×4032 portrait images)
- Next.js Image optimization with quality=100
- Keyboard navigation and touch-friendly controls

## Personal Content Structure
The gallery reflects Aaron's identity as an **Observer & Thinker**:
- **Daily observations** (日常觀察)
- **Inner dialogue** (內心對話) 
- **Growth footprints** (成長足跡)
- **Thought records** (思考記錄)
- **Life insights** (生活感悟)
- **Honest moments** (誠實時刻)