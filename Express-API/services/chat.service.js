const { GoogleGenAI } = require("@google/genai");

// AI ChatBot
const getAIreply = async (message) => {
  const ai = new GoogleGenAI(process.env.GEMINI_API_KEY);

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: message,
  });
  return response.text;
};

// Rule Based ChatBot
const getStaticReply = (message) => {
  const msg = message.toLowerCase();

  if (msg.includes("hi") || msg.includes("hello") || msg.includes("hey")) {
    return "Hello! How can I help you today?";
  }

  if (msg.includes("name")) {
    return "I am your virtual assistant. You can call me ChatBot.";
  }

  if (msg.includes("help") || msg.includes("support")) {
    return "Sure! I can help you with orders, payments, and general questions.";
  }

  if (msg.includes("order") || msg.includes("track")) {
    return "Please provide your order ID so I can check the status.";
  }

  if (msg.includes("payment") || msg.includes("refund")) {
    return "I can help you with payment or refund issues. Please share details.";
  }

  if (msg.includes("bye") || msg.includes("goodbye")) {
    return "Goodbye! Have a great day 😊";
  }

  return "I didn't understand this";
};

// service logic
module.exports.BotReply = async (message) => {
    try {
        // if(process.env.GEMINI_API_KEY){
        // }
        return await getAIreply(message);
        // return getStaticReply(message);
    } catch (error) {
        console.error("Error in BotReply:", error);

        return getStaticReply(message);

        
    }
};
