import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(request: NextRequest) {
	try {
		const { destination, duration, budget, interests } =
			await request.json();

		// Validation
		if (
			!destination ||
			!duration ||
			!budget ||
			!interests ||
			interests.length === 0
		) {
			return NextResponse.json(
				{ error: "Missing required fields" },
				{ status: 400 }
			);
		}

		// Get API key from environment variable (server-side only)
		const apiKey = process.env.GEMINI_API_KEY;
		if (!apiKey) {
			console.error("GEMINI_API_KEY is not configured");
			return NextResponse.json(
				{
					error: "Server configuration error. Please contact administrator.",
				},
				{ status: 500 }
			);
		}

		const genAI = new GoogleGenerativeAI(apiKey);
		const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

		const prompt = `You are a travel assistant. Generate a day-by-day trip plan based on:
- Destination: ${destination}
- Duration: ${duration} days
- Budget: ${budget}
- Interests: ${interests.join(", ")}

Format your response as a valid JSON array of days. Each day should contain exactly these fields:
- "title": A short title for the day (e.g., "Day 1: Arrival and City Exploration")
- "description": A detailed description of activities for the day (2-3 sentences)
- "tips": Practical travel tips for the day (1-2 sentences)

Return ONLY the JSON array, no other text. Example format:
[
  {
    "title": "Day 1: Arrival",
    "description": "Arrive at destination and settle in. Explore local area.",
    "tips": "Keep important documents handy. Stay hydrated."
  }
]`;

		const result = await model.generateContent(prompt);
		const response = await result.response;
		const text = response.text();

		// Extract JSON from response
		let jsonText = text.trim();
		const jsonMatch = text.match(/\[[\s\S]*\]/);
		if (jsonMatch) {
			jsonText = jsonMatch[0];
		}

		const parsedItinerary = JSON.parse(jsonText);

		if (!Array.isArray(parsedItinerary)) {
			throw new Error("Invalid response format from AI");
		}

		return NextResponse.json({ itinerary: parsedItinerary });
	} catch (error) {
		console.error("Error generating itinerary:", error);

		if (error instanceof SyntaxError) {
			return NextResponse.json(
				{ error: "Failed to parse AI response. Please try again." },
				{ status: 500 }
			);
		}

		return NextResponse.json(
			{ error: "Failed to generate itinerary. Please try again." },
			{ status: 500 }
		);
	}
}
