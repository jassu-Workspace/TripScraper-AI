<div align="center">

# 🌍✈️ TripScraper.ai  
### Intelligent AI-Powered Travel Planning Platform

An advanced AI-driven travel planner that creates **realistic, personalized, and budget-optimized itineraries** by simulating real-time travel data aggregation using **Google Gemini API**.

🚀 *Plan smarter. Travel stress-free. Business or leisure — handled intelligently.*

---

![AI](https://img.shields.io/badge/AI-Google%20Gemini%202.5%20Flash-blue)
![Frontend](https://img.shields.io/badge/Frontend-React%2019%20%7C%20Tailwind-06B6D4)
![Backend](https://img.shields.io/badge/Backend-Supabase-3ECF8E)
![License](https://img.shields.io/badge/License-MIT-green)

</div>

---

## 📌 Overview

**TripScraper.ai** is a modern **single-page application** that combines **Generative AI**, **intelligent budget optimization**, and a **high-quality user experience** to generate comprehensive travel itineraries.

The platform simulates real-world travel data scraping while maintaining **strict schema enforcement**, **visual analytics**, and **exportable documents**, making trip planning seamless for both **leisure travelers** and **business professionals**.

---

## ✨ Key Highlights

<<<<<<< HEAD
1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`
"# TripScraper-AI" 
"# SynapseCode-AI" 
"# SynapseCode-AI" 
"# SynapseCode-AI" 
=======
- 🤖 **AI-Powered Itinerary Generation** using Google Gemini 2.5 Flash  
- 💸 **Smart Budget Optimization** with automatic transport downgrading  
- 💼 **Business Travel Support** with meeting schedule integration  
- 📊 **Interactive Budget Analytics** (Bar & Pie Charts)  
- 📄 **One-Click PDF Export** for offline access  
- 🎟️ **Simulated Ticket Booking** with realistic PNR generation  
- 🔐 **Secure Authentication** via Supabase  

---

## 🧱 Tech Stack

### 🖥️ Frontend
- **React 19** (ESM imports via `esm.sh`)
- **Tailwind CSS**
- **Lucide React** (Icons)
- **Recharts** (Data Visualization)

### ⚙️ Backend & Services
- **Supabase** (Authentication & Database)
- **Google Gemini API** (`@google/genai`)
- **html2pdf.js** (PDF Export)

### 🎨 Fonts & CDN
- **Google Fonts – Inter**
- **Tailwind CSS CDN**

---

## 🔐 Authentication System

- Email & password authentication (Supabase Auth)
- Extended user profiles:
  - Name, phone, location, age, gender
- Email verification workflow
- Persistent sessions with auto refresh
- Real-time auth state monitoring

---

## 🧠 Intelligent Trip Planning

### 🧭 Multi-Step Planning Wizard

1. **Destination Selection**  
   - Origin, destination, start & end dates

2. **Budget & Trip Type**  
   - Total budget  
   - Leisure / Business / Hybrid

3. **Transport Preferences**  
   - Flight (Economy / Business)  
   - Train (Sleeper / AC Classes)

4. **Accommodation & Food**  
   - Hotel categories  
   - Dietary preferences

5. **Business Logic (Conditional)**  
   - Meeting locations  
   - Office hours

---

## 🤖 AI-Powered Itinerary Generation

- Strict **JSON schema enforcement**
- Day-wise timeline with:
  - Activities
  - Timings
  - Locations
- Simulated real-world data sources:
  - Skyscanner
  - Booking.com
  - Zomato
- Confidence scores (0.0 – 1.0)
- Automatic budget validation & warnings

---

## 💰 Smart Budget Management

- Real-time cost calculation
- Automatic transport downgrading if budget is insufficient
- Intelligent warnings for unrealistic budgets
- Category-wise breakdown:
  - Travel
  - Stay
  - Food
  - Activities

---

## 📊 Trip Dashboard

### 🗓️ Timeline View
- Day-by-day itinerary
- Sticky date navigation
- Icon-based activities (✈️ 🛏️ 🍽️)
- Color-coded categories

### 💳 Digital Wallet
- Simulated flight & hotel tickets
- Fake PNR & booking references
- Clean, collapsible UI

### 📈 Analytics
- Daily cost progression (Bar Chart)
- Category-wise budget distribution (Pie Chart)
- Live budget tracking

---

## 👤 User Dashboard

- Profile card with personal details
- Trip statistics:
  - Trips planned
  - Countries visited
- Quick access to new trip planning
- “Member since” details

---

## 📄 Export Functionality

- One-click **PDF export**
- Preserves:
  - Complete itinerary layout
  - Tickets
  - Budget analytics
- Offline-ready documents

---

## 📦 Data Models

### UserPreferences
```ts
{
  origin: string
  destination: string
  startDate: Date
  endDate: Date
  budget: number
  tripType: 'Leisure' | 'Business' | 'Hybrid'
  transport: 'Flight' | 'Train'
  hotelType: string
  foodPreference: string
  businessDetails?: {
    meetingLocations: string[]
    officeHours: string
  }
}
>>>>>>> 84e52c32b38d259ca2035e28bd880bb94b9ad532
"# TripScraper-AI" 
