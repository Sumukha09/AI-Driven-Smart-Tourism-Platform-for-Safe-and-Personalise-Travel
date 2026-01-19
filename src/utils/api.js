// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

/**
 * Generate a personalized travel plan using Gemini AI
 * @param {Object} tripData - The trip data from the form
 * @returns {Promise<Object>} - The generated travel plan
 */
export async function generateTravelPlan(tripData) {
    try {
        const response = await fetch(`${API_BASE_URL}/generate-travel-plan`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(tripData),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Failed to generate travel plan');
        }

        return data;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

/**
 * Check if the API is healthy
 * @returns {Promise<Object>} - Health status
 */
export async function checkApiHealth() {
    try {
        const response = await fetch(`${API_BASE_URL}/health`);
        return await response.json();
    } catch (error) {
        console.error('API Health Check Error:', error);
        return { status: 'error', message: error.message };
    }
}
