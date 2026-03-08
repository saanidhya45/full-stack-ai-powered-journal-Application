


const client = require("../config/groq");



const aiAnalysis = async (req, res) => {

    const {title, description, mood} = req.body;

    try {
        
        const response = await client.chat.completions.create({
                model : 'llama-3.3-70b-versatile',
                messages : [
                        {
                        role: "system",
                        content: `You are an empathetic journal companion. 
                        Analyze the user's journal entry and give:
                        1. A mood analysis (2-3 lines)
                        2. Key themes you noticed
                        3. One thoughtful piece of advice
                        Keep it warm and human, not clinical.`
                        },
                        {
                            role : "user",
                            content : `title:${title}\n description:${description}\Mood:${mood}`
                        }
                    ]
            
        });
          const aiReply = response.choices[0].message.content;
        return res.json({ success: true, analysis: aiReply });

    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}

module.exports = aiAnalysis