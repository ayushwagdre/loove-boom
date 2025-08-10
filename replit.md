# HeartConnect - Matrimonial Platform

## Overview

HeartConnect is a modern matrimonial web application designed to connect people looking for meaningful relationships and life partners. The platform features advanced profile matching, secure messaging, and comprehensive user management capabilities. Built as a full-stack application, it provides an intuitive interface for users to browse profiles, apply filters, and connect with potential matches through a sophisticated matching algorithm.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React with TypeScript**: Modern component-based architecture using functional components and hooks
- **Wouter**: Lightweight client-side routing for navigation between pages
- **React Query (@tanstack/react-query)**: Server state management with caching, background updates, and error handling
- **Framer Motion**: Animation library for smooth transitions and interactive UI elements
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **Shadcn/ui Components**: Pre-built, accessible UI component library with Radix UI primitives
- **Custom Fonts**: Playfair Display for headers and Inter for body text to enhance visual hierarchy

### Backend Architecture
- **Express.js**: RESTful API server with middleware for JSON parsing and request logging
- **TypeScript**: Type-safe server-side development with ES modules
- **In-Memory Storage**: Currently using a memory-based storage system with sample data seeding
- **Modular Route System**: Organized API endpoints with proper error handling and response formatting
- **Development Integration**: Hot reload with Vite integration for seamless development experience

### Data Storage Solutions
- **Database Configuration**: Drizzle ORM configured for PostgreSQL with migration support
- **Schema Design**: Well-structured database tables for users, matches, and messages with proper relationships
- **Current Implementation**: Memory storage interface that can be easily swapped for database persistence
- **Data Models**: TypeScript interfaces for User, Match, and Message entities with validation schemas

### Authentication and Authorization
- **Placeholder Implementation**: Basic user registration and profile management without authentication middleware
- **Session Management**: Configured for PostgreSQL session storage using connect-pg-simple
- **Security Considerations**: Password handling in registration flow (currently with temporary passwords for quick signup)

### External Dependencies
- **Neon Database**: PostgreSQL serverless database solution for production data storage
- **Replit Integration**: Development environment with runtime error handling and cartographer plugins
- **Build System**: Vite for client bundling and esbuild for server compilation
- **UI Ecosystem**: Comprehensive Radix UI component suite for accessible interactions

### Key Features Implementation
- **Profile Filtering**: Advanced search with multiple criteria (age, location, profession, interests)
- **Responsive Design**: Mobile-first approach with breakpoint-based layouts
- **Profile Management**: Complete user profile creation and viewing system
- **Match System**: Database schema ready for compatibility scoring and match recommendations
- **Messaging Infrastructure**: Schema and API structure for secure user communication