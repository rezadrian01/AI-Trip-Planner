# Quick Setup Guide

## Prerequisites
- Node.js 18+ installed
- A Google Gemini API key

## Setup Steps

1. **Get your Gemini API Key**
   - Go to https://makersuite.google.com/app/apikey
   - Sign in and create an API key
   - Copy the key

2. **Configure the API Key**
   - Copy `.env.example` to `.env`: `cp .env.example .env`
   - Open `.env` file
   - Replace `your_gemini_api_key_here` with your actual API key
   - Save the file
   - **Important:** The API key is stored server-side only (no NEXT_PUBLIC_ prefix) for security

3. **Install Dependencies** (if not already done)
   ```bash
   pnpm install
   ```

4. **Run the Development Server**
   ```bash
   pnpm dev
   ```

5. **Open the App**
   - Navigate to http://localhost:3000
   - Start planning your trip!

## Troubleshooting

### "API key is not configured" error
- Make sure you've created `.env` file (copy from `.env.example`)
- Verify the API key is correct (use `GEMINI_API_KEY` not `NEXT_PUBLIC_GEMINI_API_KEY`)
- Restart the dev server after adding the key

### Build errors
- Clear `.next` folder: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && pnpm install`

### API errors
- Check if your Gemini API key is valid
- Ensure you have quota remaining on your API key
- Check the browser console for detailed error messages

## Features to Try

1. **Short Trip**: Paris, 3 days, Medium budget, Culture + Food
2. **Adventure Trip**: New Zealand, 7 days, High budget, Nature + Adventure
3. **Budget Trip**: Thailand, 5 days, Low budget, Culture + Food + Shopping

Enjoy planning your trips! ✈️
