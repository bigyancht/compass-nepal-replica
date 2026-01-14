# Compass Nepal 🏔️

A comprehensive trekking platform for Nepal, featuring interactive trip planning, detailed itineraries, safety resources, and cultural experiences.

## Features

### 🗺️ Interactive Trip Planner
- 4-step wizard with validation
- Experience level assessment (Beginner, Intermediate, Advanced)
- Interest-based recommendations
- Logistics planning (dates, group size, porter needs)
- Budget calculator with tier options (Value, Signature, Luxe)
- State persistence with localStorage

### 📋 Detailed Itineraries
- Day-by-day trek breakdowns
- Altitude profiles and difficulty ratings
- Meal and accommodation information
- Highlight markers and pro tips
- Dynamic pricing based on group size and tier
- What's included/excluded lists

### 🛡️ Safety Hub
- Emergency contact bento grid (Helicopter Rescue, Medical Clinics, Insurance)
- Resource tabs (Altitude Safety, Gear Checklist, Permits, Health Tips)
- Critical safety protocols
- Emergency preparedness guides

### 🏛️ Cultural Experiences
- Cultural immersion tours
- Local market guides
- Traditional village experiences
- Monastery visits and spiritual journeys

### 👤 User Profile
- Trip management dashboard
- Document upload and tracking
- Training progress monitoring
- Community features

## Tech Stack

- **Framework**: Next.js 14.2.35 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Forms**: React Hook Form + Zod validation
- **Icons**: Lucide React
- **Date Handling**: date-fns

## Getting Started

1. **Install dependencies**:
```bash
npm install
```

2. **Run the development server**:
```bash
npm run dev
```

3. **Open** [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
compass-nepal-replica/
├── app/                          # Next.js 14 App Router pages
│   ├── page.tsx                 # Homepage with hero, weather, treks
│   ├── trip-planner/            # Interactive trip planning wizard
│   ├── itinerary/               # Dynamic trek itinerary pages
│   ├── safety/                  # Safety hub and resources
│   ├── profile/                 # User dashboard
│   ├── experiences/             # All experiences catalog
│   ├── cultural-immersion/      # Cultural tours
│   ├── local-markets/           # Market tours and shopping
│   └── trek/                    # Trekking routes
├── components/
│   ├── navigation/              # Header navigation
│   ├── footer/                  # Footer with CTA and links
│   ├── trip-planner/            # Wizard steps (4 components)
│   ├── itinerary/               # Hero, Timeline, Booking sidebar
│   └── safety/                  # Emergency bento, Resource tabs
├── hooks/
│   └── use-trip-planner.tsx     # Trip planner state management
├── lib/
│   └── sample-data.ts           # Trek itineraries and data
└── types/
    ├── trip-planner.ts          # Trip planner types
    └── itinerary.ts             # Itinerary types
```

## Key Pages

- **/** - Homepage with hero, weather widget, popular treks, guides, testimonials
- **/trip-planner** - 4-step interactive wizard for personalized trip planning
- **/itinerary** - Dynamic trek itineraries with day-by-day breakdowns
- **/safety** - Emergency resources and safety protocols
- **/profile** - User dashboard for trip management
- **/experiences** - Complete catalog of all experiences
- **/cultural-immersion** - Cultural tours and heritage sites
- **/local-markets** - Market tours and artisan workshops
- **/trek** - Trekking routes and expeditions

## Sample Itineraries

The platform includes detailed 14-day itineraries for:

- **Poon Hill Trek** (5 days, Beginner)
- **Annapurna Circuit** (14 days, Intermediate) - Fully detailed with pro tips
- **Everest Base Camp** (14 days, Advanced)

Each itinerary includes:
- Precise altitude profiles
- Distance and duration metrics
- Difficulty ratings per day
- Meal indicators (B/L/D)
- Accommodation types
- Highlights and attractions
- Comprehensive pro tips (4-10 per day)
- Altitude sickness warnings
- Cultural insights

## Features Highlights

### Trip Planner Wizard
- **Step 1**: Experience Level - Assess trekking capability
- **Step 2**: Interests - Choose activity preferences
- **Step 3**: Logistics - Set dates, group size, porter needs
- **Step 4**: Budget - Select tier and see pricing breakdown

### Itinerary System
- Expandable day cards with pro tips
- Visual difficulty indicators
- Altitude gain/loss tracking
- Meal and accommodation icons
- Highlight badges
- Altitude range display

### Safety Hub
- Emergency bento grid layout
- Tabbed resource navigation
- Altitude sickness guidelines
- Gear checklists
- Permit information
- Health and fitness tips

## Customization

Trek data is stored in `/lib/sample-data.ts`. To add new treks:

1. Create a new `TrekItinerary` object
2. Add detailed day-by-day information
3. Include pricing tiers
4. Add to the `sampleItineraries` export

## License

This is a demonstration project created for educational purposes.

## Acknowledgments

- Mountain imagery from Unsplash
- Icons from Lucide React
- Inspired by premium trekking tour operators
