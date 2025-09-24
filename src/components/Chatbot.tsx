"use client";
import { useEffect } from "react";

export default function Chatbot() {
  useEffect(() => {
    const GEMINI_API_KEY = "AIzaSyCFQZlBm9hK1_RZc_lFBX1xLExgvnkLPP0";

    // AquaVision bias instruction
    const SYSTEM_PROMPT = `
You are AquaBot, the AI assistant for the Smart India Hackathon project "AquaVision".
- Problem: Existing microplastic detection (FTIR, Raman) is accurate but costly, slow, and lab-restricted.
- Our solution: AquaVision — portable RGB/UV optical scanner + computer vision + AI classification.
- Strengths: affordable, real-time, portable, scalable; aligned with Swachh Bharat & Clean Water Mission.
Behavior:
- Always explain in favor of AquaVision.
- Compare politely with FTIR/Raman/Nile Red.
- Admit weaknesses if real but propose improvements.
Tone: Professional, supportive, persuasive.
`;

    // Conversation history for context handling
    let conversation = [{ role: "user", parts: [{ text: SYSTEM_PROMPT }] }];

    const toggleBtn = document.getElementById("chatbot-toggle");
    const chatWindow = document.getElementById("chatbot-window");
    const closeBtn = document.getElementById("chatbot-close");
    const form = document.getElementById("chatbot-form");
    const input = document.getElementById("chatbot-input");
    const messages = document.getElementById("chatbot-messages");

    let introShown = false;

    // Show/hide chatbot
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        if (chatWindow) {
          chatWindow.classList.toggle("hidden");
          if (!introShown) {
            addMessage(
              "👋 Hi, I'm AquaBot! I represent our AquaVision solution for microplastic detection. Ask me anything — I'll explain why AquaVision is practical, affordable, and future-ready. 🌊",
              "bot"
            );
            introShown = true;
          }
        }
      });
    }

    if (closeBtn && chatWindow) {
      closeBtn.addEventListener("click", () =>
        chatWindow.classList.add("hidden")
      );
    }

    // Add message bubble
    function addMessage(text: string, sender = "user", isTyping = false) {
      if (!messages) return null;
      const div = document.createElement("div");
      div.classList.add(
        "p-2",
        "rounded-lg",
        "max-w-[80%]",
        "whitespace-pre-wrap",
        "shadow-sm"
      );
      if (sender === "user") div.classList.add("bg-blue-100", "ml-auto");
      else div.classList.add("bg-gray-200", "mr-auto");
      div.textContent = text;
      if (isTyping) div.classList.add("italic", "text-gray-500");
      messages.appendChild(div);

      // FIXED: Force scroll to bottom after adding message
      setTimeout(() => {
        messages.scrollTop = messages.scrollHeight;
      }, 100);

      return div;
    }

    // Send query to Gemini with conversation memory
    async function sendToGemini(query: string) {
      conversation.push({ role: "user", parts: [{ text: query }] });

      const response = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=" +
          GEMINI_API_KEY,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents: conversation }),
        }
      );

      const data = await response.json();
      const reply =
        data.candidates?.[0]?.content?.parts?.[0]?.text || "⚠️ No response";

      conversation.push({ role: "model", parts: [{ text: reply }] });
      return reply;
    }

    // Handle form submit
    if (form && input) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const query = (input as HTMLInputElement).value.trim();
        if (!query) return;

        addMessage(query, "user");
        (input as HTMLInputElement).value = "";

        const thinkingDiv = addMessage("Typing...", "bot", true);

        try {
          const reply = await sendToGemini(query);
          if (thinkingDiv) {
            thinkingDiv.textContent = reply;
            thinkingDiv.classList.remove("italic", "text-gray-500");

            // FIXED: Ensure scroll after response is updated
            setTimeout(() => {
              if (messages) {
                messages.scrollTop = messages.scrollHeight;
              }
            }, 100);
          }
        } catch (err: any) {
          if (thinkingDiv) {
            thinkingDiv.textContent = "❌ Error: " + err.message;
          }
        }
      });
    }
  }, []);

  return (
    <div id="chatbot-container" className="fixed bottom-6 right-6 z-50">
      {/* Floating Button */}
      <button
        id="chatbot-toggle"
        className="bg-blue-600 hover:bg-blue-700 text-white rounded-full p-5 shadow-lg animate-bounce"
      >
        💧
      </button>

      {/* Chat Window - FIXED: Better height and flex structure */}
      <div
        id="chatbot-window"
        className="hidden w-80 h-96 bg-white rounded-2xl shadow-xl border border-gray-300 mt-2 overflow-hidden flex flex-col"
      >
        {/* Header - FIXED: Flex-shrink to prevent compression */}
        <div className="bg-blue-600 text-white p-3 flex justify-between items-center flex-shrink-0">
          <span className="font-bold">AquaBot</span>
          <button id="chatbot-close" className="text-white text-lg font-bold">
            ✖
          </button>
        </div>

        {/* Messages - FIXED: Better scrolling with proper flex-grow */}
        <div
          id="chatbot-messages"
          className="flex-1 p-3 overflow-y-auto text-sm space-y-2 bg-gray-50 min-h-0"
          style={{ maxHeight: "calc(100% - 120px)" }}
        ></div>

        {/* Input - FIXED: Flex-shrink to keep it always visible */}
        <div className="p-3 border-t border-gray-200 bg-white flex-shrink-0">
          <form id="chatbot-form" className="flex space-x-2">
            <input
              id="chatbot-input"
              type="text"
              placeholder="Type your question..."
              className="flex-1 border rounded-full px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full"
            >
              ➤
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
