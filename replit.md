# James's Acessórias - Real Estate Advisory Website

## Overview

This is a full-stack web application for a Brazilian real estate advisory company called "James's Acessórias". The application is a modern, responsive landing page that showcases the company's services and allows potential clients to contact them through a contact form. The site is built with a React frontend and Express.js backend, designed to help people achieve their dream of homeownership.

## System Architecture

The application follows a monorepo structure with clear separation between client and server code:

- **Frontend**: React with TypeScript, using Vite as the build tool
- **Backend**: Express.js with TypeScript for API endpoints
- **Database**: PostgreSQL with Drizzle ORM for data persistence
- **Styling**: Tailwind CSS with shadcn/ui component library
- **Deployment**: Configured for Replit's autoscale deployment

## Key Components

### Frontend Architecture
- **React with TypeScript**: Modern React application using functional components and hooks
- **Vite**: Fast build tool and development server
- **shadcn/ui**: Comprehensive UI component library based on Radix UI primitives
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Wouter**: Lightweight client-side routing
- **TanStack Query**: Data fetching and state management
- **React Hook Form**: Form handling with validation

### Backend Architecture
- **Express.js**: Web application framework for Node.js
- **TypeScript**: Type-safe JavaScript for better development experience
- **Drizzle ORM**: Type-safe database ORM with PostgreSQL support
- **Zod**: Runtime type validation for API inputs
- **RESTful API**: Simple REST endpoints for contact form submissions

### Database Schema
The application uses PostgreSQL with two main database tables:
- **users**: Basic user authentication (id, username, password)
- **contacts**: Contact form submissions (id, name, email, phone, service, message, createdAt)

Database integration is fully implemented using Drizzle ORM with Neon PostgreSQL.

### UI/UX Design
- **Portuguese Language**: All content is in Brazilian Portuguese
- **Responsive Design**: Mobile-first approach with responsive layouts
- **Modern Aesthetic**: Clean, professional design with blue and green color scheme
- **WhatsApp Integration**: Floating WhatsApp button and direct messaging links
- **Smooth Scrolling**: Navigation with smooth scroll to sections

## Data Flow

1. **Contact Form Submission**: Users fill out a contact form with their details and service interest
2. **Form Validation**: Client-side validation using React Hook Form with Zod schemas
3. **API Request**: Form data is sent to `/api/contact` endpoint
4. **Database Storage**: Express server validates data and stores it in PostgreSQL using Drizzle ORM
5. **Response Handling**: Success/error feedback is displayed to the user via toast notifications
6. **Data Persistence**: All contact submissions are permanently stored in the database for future reference

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL driver for Neon
- **drizzle-orm**: TypeScript ORM for database operations
- **@tanstack/react-query**: Server state management
- **@radix-ui/***: Accessible UI component primitives
- **react-hook-form**: Form state management
- **zod**: Schema validation

### Development Tools
- **tsx**: TypeScript execution for development
- **esbuild**: JavaScript bundler for production builds
- **drizzle-kit**: Database migrations and schema management

## Deployment Strategy

The application is configured for deployment on Replit's platform:

- **Development**: Uses `npm run dev` to start both frontend and backend servers
- **Production Build**: Vite builds the frontend assets, esbuild bundles the backend
- **Environment**: Requires `DATABASE_URL` environment variable for PostgreSQL connection
- **Port Configuration**: Backend runs on port 5000, mapped to external port 80
- **Auto-scaling**: Configured for Replit's autoscale deployment target

### Build Process
1. Frontend assets are built using Vite and output to `dist/public`
2. Backend is bundled using esbuild and output to `dist/index.js`
3. Static files are served by the Express server in production

## User Preferences

Preferred communication style: Simple, everyday language.

## Contact Information

- **WhatsApp**: (11) 95559-2454
- **Facebook**: https://www.facebook.com/profile.php?id=61577594859853
- **Email**: jamessacessorias@gmail.com
- **Location**: São Paulo, SP

## Changelog

Changelog:
- June 25, 2025. Initial setup
- June 26, 2025. Updated with real contact information and custom SVG logos
- June 26, 2025. Database integration complete - migrated from memory storage to PostgreSQL with Drizzle ORM
- June 26, 2025. Tested artistic logo design, reverted to clean original design per user preference
- June 26, 2025. Updated tagline from "Sua casa própria realizada" to "Ache sua casa aqui" across all components