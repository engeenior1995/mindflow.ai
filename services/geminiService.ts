
import { GoogleGenAI, Type } from "@google/genai";
import { StressLevel, WellnessSignals } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export async function getWellnessInsight(level: StressLevel, score: number, signals: WellnessSignals): Promise<string> {
  const prompt = `
    You are a supportive wellness assistant. You are NOT a therapist.
    User's Current Wellness State:
    - Stress Level: ${level} (Score: ${score}/10)
    - Context: Sleep hours: ${signals.sleepHours}, Meeting density: ${signals.meetingDensity}/10, Activity Intensity: ${signals.activityIntensity}/10.
    
    Explain this stress level simply and suggest exactly ONE small, achievable micro-reset action (less than 5 minutes) based on this data.
    Be calm, intelligent, and proactive. Keep it brief.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.7,
        topP: 0.9,
      }
    });

    return response.text || "You're doing great. Take a slow deep breath to center yourself.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Your stress markers are slightly elevated. Try a 2-minute mindful breathing exercise.";
  }
}

export async function chatWithWellnessAssistant(history: {role: string, parts: {text: string}[]}[], message: string) {
  const systemInstruction = `
    You are a compassionate wellness chatbot for MindFlow AI. 
    Your goal is to help users manage stress through conversation.
    Ask thoughtful questions to understand their mood. 
    Based on their responses, provide a "Mood Detection" summary and a proactive wellness tip.
    Keep responses short, warm, and professional. 
    IMPORTANT: You are NOT a therapist.
  `;

  try {
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction,
        temperature: 0.8,
      },
    });

    const response = await chat.sendMessage({ message });
    return response.text;
  } catch (error) {
    console.error("Chat Error:", error);
    return "I'm here for you. How has your day been feeling so far?";
  }
}
