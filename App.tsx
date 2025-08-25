
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { GoogleGenAI, Chat } from "@google/genai";
import { Header } from './components/Header';
import { ChatWindow } from './components/ChatWindow';
import { InputBar } from './components/InputBar';
import type { Message } from './types';
import { Sender } from './types';
import { ACI_SYSTEM_PROMPT } from './constants';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: crypto.randomUUID(),
      text: "I am an Artificial Capable Intelligence (ACI). How can I assist you with complex tasks today?",
      sender: Sender.ACI,
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const chatRef = useRef<Chat | null>(null);
  const isInitialized = useRef(false);

  useEffect(() => {
    if (isInitialized.current) return;
    isInitialized.current = true;
    
    const initializeChat = () => {
      try {
        if (!process.env.API_KEY) {
          throw new Error("API_KEY environment variable not set.");
        }
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        chatRef.current = ai.chats.create({
          model: 'gemini-2.5-flash',
          config: {
            systemInstruction: ACI_SYSTEM_PROMPT,
          },
        });
      } catch (error) {
        console.error("Failed to initialize chat:", error);
        setMessages(prev => [...prev, {
          id: crypto.randomUUID(),
          text: "Error: Could not initialize the ACI. Please check the API key and console for details.",
          sender: Sender.ACI
        }]);
      }
    };
    
    initializeChat();
  }, []);

  const handleSendMessage = useCallback(async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage: Message = {
      id: crypto.randomUUID(),
      text,
      sender: Sender.User,
    };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      if (!chatRef.current) {
        throw new Error("Chat is not initialized.");
      }
      
      const response = await chatRef.current.sendMessage({ message: text });
      const aciResponse: Message = {
        id: crypto.randomUUID(),
        text: response.text,
        sender: Sender.ACI,
      };
      setMessages(prev => [...prev, aciResponse]);

    } catch (error) {
      console.error("Error sending message:", error);
      const errorMessage: Message = {
        id: crypto.randomUUID(),
        text: "Sorry, I encountered an error while processing your request. Please try again.",
        sender: Sender.ACI,
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading]);

  return (
    <div className="h-screen w-screen bg-slate-900 text-gray-200 flex flex-col font-sans">
      <Header />
      <ChatWindow messages={messages} isLoading={isLoading} />
      <InputBar onSendMessage={handleSendMessage} isLoading={isLoading} />
    </div>
  );
};

export default App;
