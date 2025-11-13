# EventoMeet - Navigation Guide

## Pages Overview

### Authentication & Onboarding
- **Login Page** - Sign in with email/password or social auth (Google, LinkedIn)
- **Signup Page** - Create new account with profile information
- **Onboarding** - 4-step guided setup for new users (role, bio, interests, goals)

### Main Application Pages
1. **Home Feed** - LinkedIn-style activity feed with posts, events, and networking
2. **Profile Page** - User profile with activity, experience, and events tabs
3. **Messages** - Real-time messaging interface with conversation list
4. **Notifications** - Activity notifications with filtering (all, unread, connections, events)
5. **Event Calendar** - Calendar view and list view of events with filtering
6. **Matchmaking** - AI-powered connection suggestions with swipe interface
7. **Company Page** - Company profile with team, services, and reviews

### Admin Dashboard
1. **Dashboard** - Overview with stats, charts, and recent activity
2. **Users** - User management with search and filtering
3. **Events** - Event management and analytics
4. **Payments** - Transaction tracking and revenue reports
5. **Reports** - Analytics and downloadable reports

## Features Implemented

### Design System
- **Colors**: #00D3F3 (primary cyan) and Black
- **Style**: Modern, rounded corners (rounded-2xl), minimal design
- **Typography**: Clean, professional fonts with proper hierarchy
- **Shadows**: Soft shadows throughout (shadow-md, shadow-lg)

### Key Components
- Responsive navigation (desktop sidebar + mobile bottom nav)
- Post cards with like/comment/share functionality
- Event cards with registration
- Connection suggestion cards
- Admin tables with sorting and filtering
- Charts and analytics (Line, Bar, Pie charts)

### Responsive Design
- Mobile-first approach
- Breakpoints: sm, md, lg, xl
- Hidden/visible elements based on screen size
- Touch-optimized controls for mobile

## Navigation Flow

### Getting Started
1. Application starts on **Login Page**
2. Can switch to **Signup Page**
3. After signup → **Onboarding** (4 steps)
4. After onboarding/login → **Home Feed**

### Main Navigation
Use the top navigation bar to switch between:
- Home → Main feed
- Profile → Your profile page
- Messages → Chat interface
- Notifications → Activity updates
- Calendar → Event calendar
- Matchmaking → AI connections
- Company → Company profile example
- Admin → Admin dashboard

### Admin Navigation
Within admin panel, use left sidebar to access:
- Dashboard → Analytics overview
- Users → User management
- Events → Event management
- Payments → Transaction tracking
- Reports → Analytics reports

## Quick Tips

1. **To test login**: Click "Sign In" button on login page (no validation for demo)
2. **To test signup**: Fill form and click "Create Account" → goes to onboarding
3. **To skip onboarding**: Click "Skip for now" at bottom
4. **To switch pages**: Use the horizontal navigation bar below header
5. **Admin access**: Click "Admin" button in top navigation

## Component Structure

```
/pages
  ├── Login.tsx
  ├── Signup.tsx
  ├── Onboarding.tsx
  ├── Home.tsx
  ├── Profile.tsx
  ├── Messages.tsx
  ├── Notifications.tsx
  ├── EventCalendar.tsx
  ├── Matchmaking.tsx
  ├── CompanyPage.tsx
  └── /admin
      ├── Dashboard.tsx
      ├── Users.tsx
      ├── Events.tsx
      ├── Payments.tsx
      └── Reports.tsx

/components
  ├── Header.tsx
  ├── Sidebar.tsx
  ├── RightSidebar.tsx
  ├── MobileNav.tsx
  ├── CreatePost.tsx
  ├── PostCard.tsx
  ├── EventCard.tsx
  ├── SuggestedConnection.tsx
  ├── AdminLayout.tsx
  └── /ui (ShadCN components)
```

## Future Enhancements

- Add Supabase for real backend functionality
- Implement real-time messaging
- Add search functionality
- Enable actual event registration
- Add payment processing
- Implement notifications system
- Add analytics tracking
