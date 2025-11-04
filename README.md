# Trip Planner AI ✈️

A lightweight, AI-powered trip planner built with Next.js, TypeScript, ShadCN UI, and Gemini API. Generate personalized travel itineraries instantly without authentication or database setup.

## Features

✨ **AI-Powered Itineraries** - Generate personalized travel plans using Google's Gemini API  
🎨 **Beautiful UI** - Clean, responsive design with ShadCN UI components  
⚡ **Instant Results** - No authentication or database required  
🎯 **Customizable** - Choose destination, duration, budget, and interests  
📱 **Mobile-Friendly** - Fully responsive design for all devices  

## Tech Stack

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **ShadCN UI** - Beautiful, accessible UI components
- **TailwindCSS** - Utility-first CSS framework
- **Gemini API** - Google's generative AI for trip planning
- **Lucide Icons** - Beautiful icon library

## Getting Started

### 1. Get Your Gemini API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy your API key

### 2. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
GEMINI_API_KEY=your_gemini_api_key_here
```

Or copy from the example:

```bash
cp .env.example .env
```

Then add your API key to `.env`.

**Note:** The API key is stored server-side only (without `NEXT_PUBLIC_` prefix) for better security. It will never be exposed to the client browser.

### 3. Install Dependencies

```bash
pnpm install
# or
npm install
# or
yarn install
```

### 4. Run the Development Server

```bash
pnpm dev
# or
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the app.

## How to Use

1. **Enter Destination** - Where do you want to go?
2. **Set Duration** - How many days will you travel?
3. **Choose Budget** - Low, Medium, or High
4. **Select Interests** - Pick from Nature, Culture, Food, Adventure, Shopping
5. **Generate Plan** - Click the button and let AI create your itinerary!

The app will generate a day-by-day travel plan with activities and tips for each day.

## Project Structure

```
trip-planner/
├── app/
│   ├── api/
│   │   └── generate-itinerary/
│   │       └── route.ts    # Backend API route for Gemini
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main trip planner page
│   └── globals.css         # Global styles
├── components/
│   └── ui/                 # ShadCN UI components
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       ├── label.tsx
│       ├── select.tsx
│       ├── checkbox.tsx
│       └── skeleton.tsx
├── lib/
│   └── utils.ts            # Utility functions
└── .env                    # Environment variables (not tracked)
```

## Architecture

The app follows a secure client-server architecture:

```
┌─────────────────┐
│  Client/Browser │
│   (page.tsx)    │
└────────┬────────┘
         │ POST /api/generate-itinerary
         │ { destination, duration, budget, interests }
         ▼
┌─────────────────┐
│  Backend API    │
│   (route.ts)    │ 🔐 GEMINI_API_KEY stored here
└────────┬────────┘
         │ API call with key
         ▼
┌─────────────────┐
│   Gemini API    │
│  (Google AI)    │
└────────┬────────┘
         │ Generated itinerary
         ▼
    Back to client
```

**Security Benefits:**
- ✅ API key never exposed to browser
- ✅ Server validates all requests
- ✅ Additional security layers can be added (rate limiting, auth, etc.)

For more details, see [SECURITY.md](./SECURITY.md).

## Customization

### Changing the Color Scheme

The app uses `#00BFA6` (teal) as the primary accent color. To change it:

1. Update colors in `components/ui/button.tsx`
2. Update colors in `app/page.tsx` (gradient backgrounds, icons)
3. Update focus ring colors in input components

### Modifying the AI Prompt

Edit the prompt in `app/page.tsx` under the `generateItinerary` function to customize:
- Response format
- Level of detail
- Additional fields (e.g., estimated costs, restaurants)

## Deploy on Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/trip-planner)

1. Push your code to GitHub
2. Import the project to Vercel
3. Add `NEXT_PUBLIC_GEMINI_API_KEY` in Environment Variables
4. Deploy!

## License

MIT

## Credits

Powered by [Google Gemini AI](https://ai.google.dev/) ✨
