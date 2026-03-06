import { useState, useEffect, useRef } from "react";
import { INVERTERS } from "../data/mockData";

export default function VoiceAssistant({ setView, onSearchInverter }) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [response, setResponse] = useState("");
  const [showDialog, setShowDialog] = useState(false);
  const recognitionRef = useRef(null);
  const synthRef = useRef(window.speechSynthesis);

  useEffect(() => {
    // Check if browser supports speech recognition
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      console.error("Speech recognition not supported");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    recognition.onstart = () => {
      setIsListening(true);
      setTranscript("Listening...");
    };

    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      setTranscript(text);
      processCommand(text);
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      setIsListening(false);
      setResponse("Sorry, I couldn't understand that. Please try again.");
      speak("Sorry, I couldn't understand that. Please try again.");
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  const speak = (text) => {
    // Cancel any ongoing speech
    synthRef.current.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;
    synthRef.current.speak(utterance);
  };

  const processCommand = (text) => {
    const lowerText = text.toLowerCase();
    
    // Command: Open/Show inverters view
    if (lowerText.includes("show") && lowerText.includes("inverter")) {
      if (!lowerText.match(/inverter\s+\d+/)) {
        setView("inverters");
        const msg = "Opening inverters view";
        setResponse(msg);
        speak(msg);
        return;
      }
    }

    // Command: Open specific inverter by number
    const inverterMatch = lowerText.match(/(?:open|show|display|view)\s+inverter\s+(?:number\s+)?(\d+)/);
    if (inverterMatch) {
      const inverterNum = parseInt(inverterMatch[1]);
      const inverter = INVERTERS.find(inv => inv.id === inverterNum);
      
      if (inverter) {
        setView("inverters");
        if (onSearchInverter) {
          onSearchInverter(inverter.name);
        }
        const msg = `Opening ${inverter.name}`;
        setResponse(msg);
        speak(msg);
      } else {
        const msg = `Inverter ${inverterNum} not found. We have ${INVERTERS.length} inverters.`;
        setResponse(msg);
        speak(msg);
      }
      return;
    }

    // Command: Search inverter by name
    const searchMatch = lowerText.match(/(?:search|find)\s+(?:for\s+)?inverter\s+(.+)/);
    if (searchMatch) {
      const searchTerm = searchMatch[1];
      setView("inverters");
      if (onSearchInverter) {
        onSearchInverter(searchTerm);
      }
      const msg = `Searching for inverter ${searchTerm}`;
      setResponse(msg);
      speak(msg);
      return;
    }

    // Command: Open dashboard
    if (lowerText.includes("dashboard") || lowerText.includes("home")) {
      setView("dashboard");
      const msg = "Opening dashboard";
      setResponse(msg);
      speak(msg);
      return;
    }

    // Command: Open plants
    if (lowerText.includes("plant") && !lowerText.includes("inverter")) {
      setView("plants");
      const msg = "Opening plants view";
      setResponse(msg);
      speak(msg);
      return;
    }

    // Command: Open sensors
    if (lowerText.includes("sensor")) {
      setView("sensors");
      const msg = "Opening sensors view";
      setResponse(msg);
      speak(msg);
      return;
    }

    // Command: Open alerts
    if (lowerText.includes("alert")) {
      setView("alerts");
      const msg = "Opening alerts view";
      setResponse(msg);
      speak(msg);
      return;
    }

    // Command: How many inverters
    if (lowerText.includes("how many") && lowerText.includes("inverter")) {
      const msg = `You have ${INVERTERS.length} inverters in the system`;
      setResponse(msg);
      speak(msg);
      return;
    }

    // Command: List inverters
    if (lowerText.includes("list") && lowerText.includes("inverter")) {
      setView("inverters");
      const msg = `Showing all ${INVERTERS.length} inverters`;
      setResponse(msg);
      speak(msg);
      return;
    }

    // Default: Unknown command
    const msg = "I didn't understand that. Try saying 'open inverter 5' or 'show inverters'";
    setResponse(msg);
    speak(msg);
  };

  const startListening = () => {
    if (recognitionRef.current && !isListening) {
      setShowDialog(true);
      setTranscript("");
      setResponse("");
      recognitionRef.current.start();
    }
  };

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
    }
  };

  const closeDialog = () => {
    setShowDialog(false);
    stopListening();
    synthRef.current.cancel();
  };

  return (
    <>
      {/* Floating Voice Button */}
      <button
        onClick={startListening}
        style={{
          position: "fixed",
          bottom: 32,
          right: 32,
          width: 64,
          height: 64,
          borderRadius: "50%",
          background: isListening 
            ? "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
            : "linear-gradient(135deg, #1d8cf8 0%, #1560bd 100%)",
          border: "none",
          boxShadow: "0 8px 24px rgba(29, 140, 248, 0.4)",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 28,
          transition: "all 0.3s ease",
          zIndex: 1000,
          animation: isListening ? "pulse 1.5s infinite" : "none",
        }}
        title="Voice Assistant (Click to speak)"
      >
        {isListening ? "🎤" : "🎙️"}
      </button>

      {/* Voice Dialog */}
      {showDialog && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0, 0, 0, 0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1001,
          }}
          onClick={closeDialog}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "white",
              borderRadius: 20,
              padding: "32px",
              maxWidth: 500,
              width: "90%",
              boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
            }}
          >
            {/* Header */}
            <div style={{ display: "flex", alignItems: "center", marginBottom: 24 }}>
              <div style={{ fontSize: 32, marginRight: 12 }}>🎙️</div>
              <div>
                <div style={{ fontSize: 20, fontWeight: 700, color: "#1e3a5f" }}>
                  Voice Assistant
                </div>
                <div style={{ fontSize: 13, color: "#94a3b8" }}>
                  {isListening ? "Listening..." : "Ready"}
                </div>
              </div>
              <div style={{ flex: 1 }} />
              <button
                onClick={closeDialog}
                style={{
                  background: "none",
                  border: "none",
                  fontSize: 24,
                  color: "#94a3b8",
                  cursor: "pointer",
                }}
              >
                ✕
              </button>
            </div>

            {/* Transcript */}
            {transcript && (
              <div
                style={{
                  background: "#f0f6ff",
                  padding: "16px",
                  borderRadius: 12,
                  marginBottom: 16,
                }}
              >
                <div style={{ fontSize: 12, color: "#64748b", marginBottom: 4, fontWeight: 600 }}>
                  You said:
                </div>
                <div style={{ fontSize: 15, color: "#334155", fontWeight: 500 }}>
                  {transcript}
                </div>
              </div>
            )}

            {/* Response */}
            {response && (
              <div
                style={{
                  background: "#f0fdf4",
                  padding: "16px",
                  borderRadius: 12,
                  marginBottom: 16,
                }}
              >
                <div style={{ fontSize: 12, color: "#16a34a", marginBottom: 4, fontWeight: 600 }}>
                  Assistant:
                </div>
                <div style={{ fontSize: 15, color: "#334155", fontWeight: 500 }}>
                  {response}
                </div>
              </div>
            )}

            {/* Commands Help */}
            <div style={{ marginTop: 24, paddingTop: 24, borderTop: "1px solid #f1f5f9" }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#64748b", marginBottom: 12 }}>
                Try these commands:
              </div>
              <div style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.8 }}>
                • "Open inverter 5"<br />
                • "Show inverters"<br />
                • "Go to dashboard"<br />
                • "Show sensors"<br />
                • "How many inverters"
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
              <button
                onClick={isListening ? stopListening : startListening}
                style={{
                  flex: 1,
                  padding: "12px 24px",
                  borderRadius: 10,
                  border: "none",
                  background: isListening
                    ? "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
                    : "linear-gradient(135deg, #1d8cf8 0%, #1560bd 100%)",
                  color: "white",
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                {isListening ? "⏹ Stop" : "🎤 Start Listening"}
              </button>
              <button
                onClick={closeDialog}
                style={{
                  padding: "12px 24px",
                  borderRadius: 10,
                  border: "1px solid #e2e8f0",
                  background: "white",
                  color: "#64748b",
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CSS Animation */}
      <style>{`
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            box-shadow: 0 8px 24px rgba(245, 87, 108, 0.4);
          }
          50% {
            transform: scale(1.05);
            box-shadow: 0 8px 32px rgba(245, 87, 108, 0.6);
          }
        }
      `}</style>
    </>
  );
}
