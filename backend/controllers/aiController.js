
const summarizeTask = async (req, res) => {
    try {
        const { message, history = [] } = req.body;

        if (!message || !message.trim()) {
            return res.status(400).json({
                message: 'Please enter a message'
            });
        }

        if (!process.env.GEMINI_API_KEY) {
            return res.status(500).json({
                message: 'Gemini API key is not configured'
            });
        }

        const { GoogleGenAI } = await import('@google/genai');

        const ai = new GoogleGenAI({
            apiKey: process.env.GEMINI_API_KEY
        });

        const contents = [
            ...history.map(item => ({
                role: item.role,
                parts: [{ text: item.text }]
            })),
            {
                role: 'user',
                parts: [{ text: message }]
            }
        ];

        const response = await ai.models.generateContent({
            model: 'gemini-3.5-flash-lite',
            contents
        });

        res.status(200).json({
            message: 'AI response generated successfully',
            reply: response.text
        });

    } catch (error) {
        console.error('AI Chat Error:', error.message);

        res.status(500).json({
            message: 'Unable to generate response. Please try again.'
        });
    }
};

module.exports = { summarizeTask };
