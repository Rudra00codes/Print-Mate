# PrintMate - Campus Printing Service PWA

## Executive Summary

**Product Name:** PrintMate

**Purpose:** A Progressive Web App that enables college students to order printing and photocopying services directly from their mobile devices, with delivery to campus locations.

**Target Users:** College students at Amity University Mohali

**Business Model:** On-demand printing service with per-page pricing

## Product Overview

### Vision

Create a seamless, mobile-first ordering experience that eliminates the need for students to visit physical print shops, saving time and providing convenience.

### Core Value Proposition

* **Convenience:** Order from anywhere on campus
* **Speed:** Fast turnaround and on-campus delivery
* **Simplicity:** Upload documents via WhatsApp or web interface
* **Affordability:** Competitive pricing with transparent costs

### User Personas

**Primary Persona: College Student**

* **Age:** 18-24
* **Tech Savvy:** High mobile usage, comfortable with apps
* **Pain Points:**
  + Last-minute assignment printing
  + Long queues at print shops
  + Time constraints between classes
  + Need for quick document access
* **Goals:**
  + Quick, reliable printing
  + Affordable pricing
  + Track order status
  + Flexible payment options

**Secondary Persona: Business Owner**

* **Goals:**
  + Streamline order management
  + Reduce manual coordination
  + Track revenue and expenses
  + Manage delivery logistics

### Functional Requirements

### User Features   

**Authentication & Profile**  

* **Auth Provider:** Appwrite Auth
* User registration with email/phone
* Social login options (Google, Apple)
* Profile management (name, contact, delivery location preferences within University campus)
* Order history

**Document Upload & Management**  

* Multiple upload methods:
  + Direct file upload (PDF, DOC, DOCX, JPG, PNG)
  + Drag-and-drop interface
  + WhatsApp integration (webhook/redirect)
* File preview before ordering
* Support for multiple files in single order
* File size limit: 50MB per file

**Order Configuration**  

* **Print Options:**
  + Black & White (₹4/page)
  + Color (₹10/page)
  + Photocopies (₹3/page)
* Page range selection
* Copies quantity
* Paper size (A4 default)
* Single/double-sided printing
* Orientation (portrait/landscape)

**Pricing & Cart**  

* Real-time price calculation
* Minimum order: 5 pages
* Price breakdown display

**Delivery & Scheduling**

* Campus location selector (Specific buildings/rooms/areas)
* Delivery time estimate
* Special instructions field
* Contact number for delivery coordination

**Payment Integration**

**Payment methods**:
  + UPI
  + Cash on Delivery
* Payment confirmation
* Invoice generation

**Order Tracking**

* Order status updates:
  + Received
  + Processing
  + Printing
  + Out for Delivery
  + Delivered
* Real-time notifications
* Estimated delivery time
* Contact delivery person option

**Communication**

* In-app notifications
* WhatsApp notifications (via WhatsApp Business API)
* SMS alerts for critical updates

**Security & Role Management**

* Role-based access control (RBAC) via Appwrite
* Secure admin login with MFA support
* Access logs for all critical admin actions
* IP-based access restrictions (optional)

**Inventory Management**

* Today's orders overview
* Revenue analytics (daily/weekly/monthly)
* Pending orders queue
* Completed orders
* Popular documents/services

**Order Management**

* View order details
* Update order status
* Mark orders as complete
* Handle cancellations/refunds
* Print queue management

**Customer Management**

* View customer profiles
* Order history per customer
* Communication tools
* Feedback review

**Financial Management**

* Revenue tracking
* Profit margins
* Generate reports

**Inventory Management**

* Track stock levels (A4 paper, ink/toner)
* Usage analytics (pages printed vs supplies consumed)
* Low stock alerts
* Supplier information

**Analytics**

* Revenue charts (daily/weekly/monthly)
* Order trends and peak hours
* Popular services analysis
* Customer acquisition and retention insights

**Settings**

* Pricing configuration
* Service availability hours
* Delivery zones and hotspots
* Notification templates
* **Promo Codes:** Create and manage discount codes for students

**5. Technical Architecture**

**5.1 Tech Stack**

**Frontend**

* **Framework:** Next.js 14+ (App Router)
  + Server-side rendering for SEO
  + Built-in API routes for backend logic
  + Strong PWA support
* **UI Library:**
  + Tailwind CSS + shadcn/ui
  + Radix UI primitives
  + Lucide React icons
* **State Management:**
  + React Context + useReducer (lightweight and simple)
  + TanStack Query (for server state & API caching)
* **Form Handling:** React Hook Form + Zod validation

**Backend**

* **API:** Next.js API Routes & Appwrite Functions
* **Database:** Appwrite Databases (NoSQL)
* **Database Access:** Appwrite Web SDK (Simplified management)
* **File Storage:** Appwrite Storage
* **Authentication:** Appwrite Auth

**Services & Integrations**

* **Payment (MVP):** Cash on Delivery (COD) as primary payment method
* **Payment:** Razorpay SDK | Razorpay integration planned for future phases (optional for MVP)
* **Notifications:**
  + Push: Firebase Cloud Messaging (FCM)
  + WhatsApp: Twilio API or WhatsApp Business API
  + SMS: Twilio
* **File Processing:**
  + pdf-lib for PDF manipulation
  + Sharp for image optimization
* **Analytics:** Vercel Analytics

**Infrastructure**

* **Hosting:** Vercel (Next.js optimized)
* **Backend Hosting:** Appwrite Cloud
* **CDN:** Vercel Global CDN

**5.2 Database Schema (Simplified)**

Users

- id, clerk\_user\_id, email, phone, name, created\_at

Orders

- id, user\_id, total\_amount, status, delivery\_location,

delivery\_instructions, payment\_status, created\_at, updated\_at

OrderItems

- id, order\_id, file\_url, file\_name, print\_type,

pages, copies, price\_per\_page, total\_price

Payments

- id, order\_id, amount, payment\_method, razorpay\_payment\_id,

status, created\_at

Notifications

- id, user\_id, order\_id, type, message, read, created\_at

Settings

- id, key, value (for pricing, business hours, etc.)

**5.3 System Architecture Diagram**

                   ┌────────────────────────────────────────┐
                   │              User Devices              │
                   │      (Mobile & Desktop Browsers)       │
                   └───────────────────┬────────────────────┘
                                       │
                                       ▼
                   ┌────────────────────────────────────────┐
                   │        Next.js Frontend (PWA)          │
                   │   - UI: Tailwind + shadcn/ui           │
                   │   - State: React Context + ReactQuery  │
                   │   - Auth UI: Appwrite Auth Hooks       │
                   └───────────────────┬────────────────────┘
                                       │
                                       ▼
                   ┌────────────────────────────────────────┐
                   │       Next.js API Routes (Backend)     │
                   │   - Order APIs                         │
                   │   - File Upload API                    │
                   │   - Notification Triggers              │
                   │   - Delivery logic                     │
                   └───────────────┬───────────────┬────────┘
                                   │               │
                                   │               │
                                   ▼               ▼

        ┌──────────────────────────────┐    ┌──────────────────────────────┐
        │      Appwrite Auth           │    │    Appwrite Databases         │
        │ - User login/signup          │    │ - Users Collection            │
        │ - Session management         │    │ - Orders Collection           │
        │ - OAuth (Google/Apple)       │    │ - OrderItems Collection       │
        └──────────────────────────────┘    │ - Delivery details            │
                                             └──────────────────────────────┘
                                   │
                                   ▼
                     ┌──────────────────────────┐
                     │    Appwrite Storage       │
                     │ - Document Buckets (PDFs) │
                     │ - Document metadata       │
                     │ - Images (optional)       │
                     └──────────────────────────┘
                                   │
                                   ▼

         ┌───────────────────────────────┐
         │     Notifications Layer        │
         │  - WhatsApp (Meta Cloud API /  │
         │    Gupshup / WATI)             │
         │  - SMS (optional MSG91/Twilio) │
         │  - Push Notifications (FCM)    │
         └───────────────────────────────┘
                                   │
                                   ▼

        ┌────────────────────────────────┐
        │       Payment (MVP)             │
        │    - Cash on Delivery (COD)     │
        │    - Razorpay (future upgrade)  │
        └────────────────────────────────┘


                   ┌───────────────────────────────────────┐
                   │         Vercel Global CDN              │
                   │  - Static asset caching                │
                   │  - Edge delivery for PWA assets        │
                   └───────────────────────────────────────┘




**6. User Flows (Revised for MVP)**

**6.1 Student Order Flow**

1. **Landing Page**
→ User browses printing options, pricing, and service details.

2. **Sign Up / Login**
→ Authentication handled by Appwrite (Email/Phone/Social login).

3. **Upload Documents**
→ User selects PDF/files to upload via Appwrite Storage.
→ Chooses print settings (color/B&W, copies, page range, etc.).

4. **Review Order**
→ User reviews selected documents, print settings, and total price.

5. **Delivery Details**
→ User selects campus building/location.
→ Adds optional instructions (ex: “Call when near library”).

6. **Payment (MVP)**
→ User chooses Cash on Delivery (COD) as payment method.
→ No online payment needed for first version.

7. **Order Confirmation**
→ Order is created.
→ User receives WhatsApp/SMS/Push notification (if enabled).
→ Shows order ID and expected delivery time.

8. **Track Order**
→ Simple status updates: “Received → Processing → Out for Delivery → Delivered”.

9. **Order Delivery**
→ Delivery person hands over printed documents → collects payment.

10. **Feedback (Optional)**
→ User can rate the service or leave comments.

**6.2 Business Owner / Admin Order Flow**

1. **Login**
→ Business owner logs into admin dashboard (protected by Appwrite Auth/Roles).

2. **View Orders**
→ Dashboard displays new and pending orders.
→ Each order shows files, print settings, and delivery location.

3. **Accept & Start Processing**
→ Admin changes order status to “Processing”.

4. **Print Documents**
→ Downloads uploaded files from Appwrite Storage.
→ Prints according to customer settings.

5. **Update Status**
→ After printing → mark as “Out for Delivery”.
→ Notifications sent to user (WhatsApp/SMS/Push).

6. **Delivery**
→ Delivery person hands over prints and collects COD payment.

7. **Mark Order Complete**
→ Admin updates order to “Delivered”.

8. **Basic Insights (MVP)**
→ View simple stats like total orders, completed orders, and daily revenue.


**7. PWA Features**

**7.1 Essential PWA Capabilities**

* **Installable:** Add to home screen prompt
* **Offline Support:**
  + Cache static assets
  + Offline order draft saving
  + Queue orders when offline
* **Push Notifications:** Order status updates
* **Fast Loading:** Service worker caching
* **Responsive:** Mobile-first design, works on all devices
* **App-like Experience:** Full-screen mode, smooth animations

**7.2 PWA Manifest Configuration**

{

"name": "PrintMate - Campus Printing Service",

"short\_name": "PrintMate",

"description": "Fast printing & delivery on campus",

"start\_url": "/",

"display": "standalone",

"background\_color": "#FFC107",

"theme\_color": "#FFC107",

"icons": [...]

}


**8. Sitemap**

```text
PrintMate
│
├── Home (Public)
│   ├── Navbar
│   ├── Hero Header
│   ├── Features List
│   ├── Pricing Preview
│   ├── How It Works
│   ├── Testimonials
│   ├── FAQ
│   ├── CTA
│   └── Footer
│
├── How It Works (Public)
│   ├── Navbar
│   ├── Header
│   ├── Step-by-step Visual Guide
│   ├── Features Highlights
│   ├── FAQ
│   ├── CTA
│   └── Footer
│
├── Pricing (Public)
│   ├── Navbar
│   ├── Header
│   ├── Pricing Table
│   ├── Bulk Discounts
│   ├── FAQ
│   ├── CTA
│   └── Footer
│
├── Order Prints (Protected)
│   ├── Navbar
│   ├── Progress Indicator
│   ├── Step 1: Upload Files
│   ├── Step 2: Print Options
│   ├── Step 3: Delivery Location
│   ├── Step 4: Review & Pricing
│   ├── Step 5: Payment
│   └── Footer
│
├── My Orders (Protected)
│   ├── Navbar
│   ├── Header
│   ├── Orders List (Active/Past/Cancelled tabs)
│   └── Footer
│   │
│   └── Order Details [id]
│       ├── Navbar
│       ├── Order Summary
│       ├── Status Timeline
│       ├── Items Details
│       ├── Delivery Info
│       ├── Payment Info
│       ├── Support Actions
│       └── Footer
│
├── Profile/Account (Protected)
│   ├── Navbar
│   ├── User Info
│   ├── Saved Addresses
│   ├── Order History Summary
│   ├── Settings
│   └── Footer
│
├── Contact/Support (Public)
│   ├── Navbar
│   ├── Header
│   ├── Contact Methods
│   ├── FAQ Link
│   ├── Contact Form
│   └── Footer
│
├── About Us (Public)
│   ├── Navbar
│   ├── Story
│   ├── Mission
│   ├── Team
│   ├── CTA
│   └── Footer
│
├── Sign In (Public)
│   └── Appwrite Auth Component
│
├── Sign Up (Public)
│   └── Appwrite Auth Component
│
└── Admin Dashboard (Admin Only)
    ├── Navbar
    ├── Overview (Dashboard Home)
    │   ├── Stats Cards
    │   ├── Recent Orders
    │   └── Quick Actions
    │
    ├── Orders Management
    │   ├── All Orders List
    │   ├── Filter/Search
    │   ├── Status Updates
    │   └── Order Details Modal
    │
    ├── Inventory Tracking
    │   ├── Stock Levels
    │   ├── Usage Analytics
    │   └── Reorder Alerts
    │
    ├── Analytics
    │   ├── Revenue Charts
    │   ├── Order Trends
    │   ├── Popular Services
    │   └── Customer Insights
    │
    ├── Customers
    │   ├── Customer List
    │   ├── Order History per Customer
    │   └── Communication Tools
    │
    ├── Settings
    │   ├── Pricing Configuration
    │   ├── Business Hours
    │   ├── Delivery Zones
    │   ├── Notification Templates
    │   └── Promo Codes
    │
    └── Footer
```

**10. Key Technical Decisions**

**10.1 Why Next.js?**

* **SEO-friendly:** Server-side rendering for better discoverability
* **Performance:** Automatic code splitting and optimization
* **Full-stack:** API routes eliminate need for separate backend initially
* **PWA Support:** Excellent PWA libraries (next-pwa)
* **Developer Experience:** Hot reload, TypeScript support
* **Deployment:** Easy deployment to Vercel

**10.2 Why Appwrite?**

* **Unified Platform:** Authentication, Databases, Storage, and Functions in one place.
* **Ease of Use:** Developer-friendly SDKs and intuitive dashboard.
* **Real-time Capabilities:** Built-in support for real-time events (order updates).
* **Security:** Robust Access Control Lists (ACL) and secure authentication methods.
* **Scalability:** Appwrite Cloud handles the infrastructure, allowing focus on product features.
* **Cost-Effective:** Competitive pricing and generous free tier for MVP.

**10.4 Why Razorpay?**

* **India-Focused:** Optimized for Indian market
* **UPI Support:** Essential for student payments
* **Easy Integration:** Well-documented SDK
* **Dashboard:** Transaction management
* **Settlement:** Fast settlements to bank
* **Support:** Good customer support



**11. Security & Data Protection**

**11.1 Authentication & Authorization**
* **Session Management:** 7-day session duration with sliding window.
* **Refresh Tokens:** Automatic token refresh handled via Appwrite Web SDK.
* **Device Tracking:** Users can view and manage active sessions/devices in their profile.
* **Logout Everywhere:** Support for invalidating all active sessions across devices.

**11.2 API Security**
* **Rate Limiting:** Implement middleware-based rate limiting for Next.js API routes (using a simple token bucket or fixed window approach).
* **Input Validation:** Strict schema validation for all API requests using **Zod**.
* **Sanitization:** Sanitize all user inputs to prevent XSS and injection attacks.
* **CORS:** Restrict API access to the application's domain and trusted origins.

**11.3 File Upload Security**
* **Validation:** Strict validation of file size (max 50MB) and MIME types (PDF, JPG, PNG, DOCX).
* **Storage:** Files stored in private Appwrite Storage buckets.
* **Access Control:** Files are only accessible to the owner and administrators via Appwrite's Permission System.

**11.4 Payment Security (COD)**
* Verification of phone numbers via OTP (Appwrite Auth) to minimize fake COD orders.

**11.5 Data Privacy & Protection**
* **PII Handling:** Minimal personal data collection. Encrypt sensitive fields if stored.
* **Secure Logging:** Ensure no PII (emails, names, phone numbers) or secrets are logged in Vercel/Appwrite logs.
* **GDPR Compliance:** Provide users with the ability to delete their account and data.

**11.6 Infrastructure Security**
* **Environment Variables:** All secrets stored securely in Vercel and Appwrite environment configurations.
* **Security Headers:** Implementation of HSTS, CSP, X-Frame-Options, and X-Content-Type-Options headers.

**12. Critical Features for MVP**

**Must-Have (P0)**

✅ User registration/login (Appwrite)
✅ File upload (Appwrite Storage)
✅ Basic print options (B&W, Color)
✅ Price calculation
✅ Order placement
✅ Admin order view
✅ Order status updates
✅ Mobile-responsive design

**Should-Have (P1)**

* WhatsApp notifications
* Push notifications
* Order history
* Delivery location selection(Optional)
* File preview
* Multiple file upload
* Basic PWA features

**Nice-to-Have (P2)**

* Advanced analytics
* Inventory management
* Customer reviews
* Advanced PWA (offline ordering)

**13. Success Metrics**

**User Metrics**

* Daily Active Users (DAU)
* Orders per day
* Repeat customer rate
* App installation rate (PWA)
* User retention (7-day, 30-day)

**Business Metrics**

* Revenue (daily/weekly/monthly)
* Profit margin
* Order fulfillment time
* Delivery success rate

**Technical Metrics**

* Page load time (<3s)
* Lighthouse PWA score (>90)
* API response time (<500ms)
* Error rate (<1%)
* Uptime (>99.5%)
