import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Load environment variables from parent directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: join(__dirname, '..', '.env') });

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Travel Plan Prompt Template
const generatePrompt = (tripData) => {
    const {
        destination,
        startDate,
        endDate,
        tripType,
        budget,
        travelStyle,
        pace,
        accommodation,
        transport,
        interests,
        healthConditions,
        safetyPreference,
        specialRequests
    } = tripData;

    // Format dates
    const formatDate = (date) => {
        if (!date) return 'Not specified';
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    return `You are a professional travel planner and safety advisor.
    
    Generate a personalized travel plan using the following details:
    
    Destination: ${destination || 'Not specified'}
    Travel Dates: ${formatDate(startDate)} to ${formatDate(endDate)}
    Trip Type: ${tripType || 'Not specified'}
    Budget: ${budget || 'Not specified'}
    Travel Style: ${travelStyle || 'Not specified'}
    Pace: ${pace || 'Not specified'}
    Accommodation Preference: ${accommodation || 'Not specified'}
    Transport Preference: ${transport || 'Not specified'}
    Interests: ${interests?.length > 0 ? interests.join(', ') : 'Not specified'}
    Health Conditions: ${healthConditions || 'None specified'}
    Safety Preference: ${safetyPreference || 'Not specified'}
    Special Requests: ${specialRequests || 'None'}
    
    OUTPUT FORMAT (STRICT):
    
    1. Trip Overview
    - Destination summary (2–3 lines)
    - Best areas to stay
    - Ideal local transport
    
    2. Day-by-Day Itinerary
    For each day:
    Day X:
    - Morning:
    - Afternoon:
    - Evening:
    
    3. Food Recommendations
    - Must-try local dishes
    - Safe food tips for travelers
    
    4. Safety Insights
    - Safe areas
    - Areas to avoid
    - Common scams
    - Cultural safety tips
    
    5. Emergency Information
    - Local emergency numbers
    - Nearest hospital type
    - Embassy or consulate guidance
    
    6. Travel Checklist
    - Documents
    - Health & safety items
    - Local essentials
    
    RULES:
    - Keep content concise and practical
    - Avoid emojis
    - Do not mention AI, Gemini, or model names
    - Assume the traveler is visiting for the first time
    `;
};

// API Routes

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Agentic Travel API is running' });
});

// Generate travel plan endpoint
app.post('/api/generate-travel-plan', async (req, res) => {
    try {
        const tripData = req.body;

        if (!tripData.destination) {
            return res.status(400).json({
                success: false,
                error: 'Destination is required'
            });
        }

        if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your_gemini_api_key_here') {
            return res.status(500).json({
                success: false,
                error: 'Gemini API key is not configured. Please add your API key to the .env file.'
            });
        }

        console.log('Generating travel plan for:', tripData.destination);

        // Get the generative model
        const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

        // Generate the prompt
        const prompt = generatePrompt(tripData);

        // Generate content
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const travelPlan = response.text();

        console.log('Travel plan generated successfully');

        res.json({
            success: true,
            data: {
                destination: tripData.destination,
                travelPlan: travelPlan,
                generatedAt: new Date().toISOString()
            }
        });

    } catch (error) {
        console.error('Error generating travel plan:', error);

        res.status(500).json({
            success: false,
            error: error.message || 'Failed to generate travel plan'
        });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════════════════════╗
║          Agentic Travel Backend Server                 ║
╠════════════════════════════════════════════════════════╣
║  Status: Running                                       ║
║  Port: ${PORT}                                            ║
║  API: http://localhost:${PORT}/api                        ║
╠════════════════════════════════════════════════════════╣
║  Endpoints:                                            ║
║  - GET  /api/health              Health check          ║
║  - POST /api/generate-travel-plan Generate plan        ║
╚════════════════════════════════════════════════════════╝
    `);

    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your_gemini_api_key_here') {
        console.warn('\n⚠️  WARNING: Gemini API key is not configured!');
        console.warn('   Please add your API key to the .env file.\n');
    }
});
