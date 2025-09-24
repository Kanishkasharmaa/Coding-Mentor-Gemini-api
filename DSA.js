document.addEventListener('DOMContentLoaded', () => {
    const userInput = document.getElementById('user-input');
    const sendButton = document.getElementById('send-button');
    const chatMessages = document.getElementById('chat-messages');

    const API_KEY = "AIzaSyC7HBsNgVTD05FVDUMGMPDj22aTUOoZVAs"; 

    sendButton.addEventListener('click', sendMessage);
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    async function sendMessage() {
        const message = userInput.value.trim();
        if (message === '') return;

        appendMessage(message, 'user-message');
        userInput.value = '';

        try {
            const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-goog-api-key': API_KEY
                },
                body: JSON.stringify({
                    contents: [{ parts: [{ text: message }] }],
                    generationConfig: {
                        temperature: 0.7, // You can adjust this
                    },
                    systemInstruction: `You are a dsa instructor.You will only reply to the problem related to
                    data structure and algorithm. You have to solve query of user in simplest way. If user ask any question 
                    which is not related to data structure and algorithm, reply him rudely
                    Example: If user asks, how are you
                    You will reply: You dumb ask me some sensible question like this message you can reply anything more rudely
                    Else reply him politely with simple explaination`
                })
            });

            const data = await response.json();
            const botResponse = data.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, I couldn't get a response.";
            appendMessage(botResponse, 'bot-message');

        } catch (error) {
            console.error('Error fetching from API:', error);
            appendMessage("Error: Could not connect to the DSA instructor. Please try again.", 'bot-message');
        }
        chatMessages.scrollTop = chatMessages.scrollHeight; // Scroll to bottom
    }

    function appendMessage(text, className) {
        const messageElement = document.createElement('div');
        messageElement.classList.add('message', className);
        messageElement.innerText = text;
        chatMessages.appendChild(messageElement);
    }
});



// import { GoogleGenAI } from "@google/genai";

// const ai = new GoogleGenAI({apiKey:"AIzaSyC7HBsNgVTD05FVDUMGMPDj22aTUOoZVAs"});

// async function main() {
//   const response = await ai.models.generateContent({
//     model: "gemini-2.5-flash",
//     contents: "Who is president of usa",
//     config: {
//         systemInstruction: `You are a dsa instructor.You will only reply to the problem related to
//         data structure and algorithm. You have to solve query of user in simplest way. If user ask any question 
//         which is not related to data structure and algorithm, reply him rudely
//         Example: If user asks, how are you
//         You will reply: You dumb ask me some sensible question like this message you can reply anything more rudely
//         Else reply him politely with simple explaination`,
//     }
//   });
//   console.log(response.text);
// }

// main();