# Tax Registration and Reporting System - MVP Implementation

## Core Features to Implement

### 1. Authentication & Navigation
- **src/components/AuthGuard.tsx** - Simple password protection for admin
- **src/components/Navigation.tsx** - Main navigation component
- **src/pages/UserPortal.tsx** - User portal landing page
- **src/pages/AdminPortal.tsx** - Admin portal with password protection

### 2. Tax Registration System (3-page form)
- **src/pages/TaxRegistration.tsx** - Main tax registration component
- **src/components/forms/Page1BasicInfo.tsx** - Basic registration info
- **src/components/forms/Page2OwnerInfo.tsx** - Owner and responsible person forms
- **src/components/forms/Page3DataSummary.tsx** - Data summary and object tax input
- **src/lib/taxFormValidation.ts** - Form validation utilities
- **src/lib/taxFormData.ts** - Data structure and constants

### 3. Sales Reporting System
- **src/pages/SalesReporting.tsx** - Monthly sales reporting form
- **src/components/SalesTable.tsx** - Dynamic sales table (1-31 days)
- **src/lib/restaurantData.ts** - Restaurant list and reporting logic

### 4. Admin Dashboard
- **src/pages/AdminDashboard.tsx** - Admin data management
- **src/components/DataExport.tsx** - Export functionality (Excel/Word simulation)
- **src/lib/dataStorage.ts** - Local storage management for data persistence

### 5. Shared Components
- **src/components/CaptchaVerification.tsx** - Simple CAPTCHA component
- **src/components/FormField.tsx** - Reusable form field with validation

## Data Storage Strategy
- Use localStorage for MVP (simulates database)
- Real-time updates through React state management
- Export functionality using client-side libraries

## Key Validation Rules
- NIK: 16 digits, numbers only
- NPWP: 15 digits, numbers only  
- Phone: Start with 08, numbers only
- Email: Auto @gmail.com suffix
- Text fields: Auto uppercase for addresses
- RT/RW: Numbers with slash format
- Postal Code: 5 digits

## File Limit: 8 core files (excluding shared components)