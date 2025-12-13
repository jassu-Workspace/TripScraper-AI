import { GoogleGenAI, Type } from "@google/genai";
import { UserPreferences, TripPlan } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateTripPlan = async (prefs: UserPreferences): Promise<TripPlan> => {
  const model = "gemini-2.5-flash";

  const systemInstruction = `
    You are the backend engine for "TripScraper.ai", a professional travel agency application.
    Your job is to generate a realistic, scraped-data simulation for a trip.

    CRITICAL INSTRUCTIONS:
    1. **Budget vs Transport**: 
       - If the user selected 'FLIGHT' but the budget is too low (e.g., <$200 for international, <$50 for long domestic), automatically SWITCH to 'TRAIN'. 
       - If you switch, add a "warning" string to the output explaining why ("Budget insufficient for flights, switched to Train").
       - If user selected 'ANY', choose the best fit for budget.
    
    2. **Timings**: 
       - Be extremely specific with timings (e.g., "09:00 AM - 10:30 AM").
       - Organize the day logically: Travel -> Check-in -> Lunch -> Activity -> Dinner.

    3. **Scraping Simulation**:
       - Provide specific "Source Names" (Skyscanner, Makemytrip, Booking.com, Uber, Zomato).
       - Provide "Confidence Scores" (0.85 - 0.99).
       - Include actionable links (e.g., "https://www.skyscanner.com/...", "https://www.zomato.com/...").

    4. **Digital Wallet Tickets**:
       - Generate fake ticket details for the transport and hotel in the 'tickets' array.
  `;

  const prompt = `
    Generate a JSON trip plan for:
    ${JSON.stringify(prefs, null, 2)}

    Output strictly in this JSON format:
    {
      "destination": "string",
      "totalCost": number,
      "summary": "string",
      "warnings": ["string (optional)"],
      "tickets": [
        {
          "type": "FLIGHT" | "TRAIN" | "HOTEL",
          "details": "string (e.g. Flight AA123, Seat 4B)",
          "reference": "string (e.g. PNR: XYZ123)"
        }
      ],
      "days": [
        {
          "day": number,
          "date": "string (YYYY-MM-DD)",
          "items": [
            {
              "id": "string",
              "title": "string",
              "description": "string",
              "time": "string (HH:MM - HH:MM)",
              "cost": number,
              "category": "TRAVEL" | "STAY" | "FOOD" | "ACTIVITY" | "BUSINESS",
              "sourceName": "string",
              "sourceUrl": "string",
              "confidenceScore": number,
              "location": "string",
              "rating": "string",
              "actionLink": "string"
            }
          ]
        }
      ]
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            destination: { type: Type.STRING },
            totalCost: { type: Type.NUMBER },
            summary: { type: Type.STRING },
            warnings: { type: Type.ARRAY, items: { type: Type.STRING } },
            tickets: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  type: { type: Type.STRING, enum: ["FLIGHT", "TRAIN", "HOTEL"] },
                  details: { type: Type.STRING },
                  reference: { type: Type.STRING }
                }
              }
            },
            days: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  day: { type: Type.NUMBER },
                  date: { type: Type.STRING },
                  items: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        id: { type: Type.STRING },
                        title: { type: Type.STRING },
                        description: { type: Type.STRING },
                        time: { type: Type.STRING },
                        cost: { type: Type.NUMBER },
                        category: { type: Type.STRING, enum: ["TRAVEL", "STAY", "FOOD", "ACTIVITY", "BUSINESS"] },
                        sourceName: { type: Type.STRING },
                        sourceUrl: { type: Type.STRING },
                        confidenceScore: { type: Type.NUMBER },
                        location: { type: Type.STRING },
                        rating: { type: Type.STRING },
                        actionLink: { type: Type.STRING }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      },
      contents: prompt
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as TripPlan;

  } catch (error) {
    console.error("Gemini Scraper Error:", error);
    throw error;
  }
};
