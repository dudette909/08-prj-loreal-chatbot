/* DOM elements */
const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const chatWindow = document.getElementById("chatWindow");

// Set initial message
chatWindow.textContent = "👋 Hello! How can I help you today?";

// Initializing array to keep track of the convo history
let messages = [
  {
    role: "system",
    content:
      "You are a helpful L'Oréal beauty routine advisor. Listen to the user and their questions to suggest practical routines and L'Oréal products and answer follow-up questions. Do not invent product ingredients or claims, and do not answer any questions unrelated to the L'Oréal brand and products. Questions regarding topics like skincare, haircare, makeup, fragrance, and other related areas are allowed",
  },
];

// the Cloudflare Worker URL
const workerUrl = "https://loreal-worker.tahimes4000.workers.dev/";

/* Handle form submit */
chatForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  chatWindow.textContent = "Thinking...";

  messages.push({ role: "user", content: userInput.value });

  // When using Cloudflare, you'll need to POST a `messages` array in the body,
  // and handle the response using: data.choices[0].message.content
  try {
    const response = await fetch(workerUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages }),
    });

    if (!response.ok) {
      throw new Error(`Worker request failed: ${response.status}`);
    }

    const data = await response.json();
    const reply = data.choices[0].message.content;
    messages.push({ role: "assistant", content: reply });
    chatWindow.textContent = reply;
  } catch (error) {
    console.error("Error", error);
    chatWindow.textContent = "Sorry, something went wrong.";
  }

  userInput.value = "";
  // Show message
  //chatWindow.innerHTML = "Connect to the OpenAI API for a response!";
});
