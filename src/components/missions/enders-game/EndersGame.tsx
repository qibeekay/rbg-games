import React, { useEffect, useRef, useState } from "react";
import type { Choice, HistoryItem, StoryNodeId } from "../../../types";
import { ENDERS_STORY_DATA } from "../../../utils/constant";
import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";

const EndersGame = () => {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [currentNodeId, setCurrentNodeId] = useState<StoryNodeId>("start");
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const bottomRef = useRef<HTMLDivElement>(null);
  const currentNode = ENDERS_STORY_DATA[currentNodeId];
  const fullText = currentNode.text;

  const navigate = useNavigate();

  const onExit = () => {
    navigate(-1);
  };

  // Auto-scroll effect
  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [displayedText, history, isTyping]);

  // Typewriter Effect
  useEffect(() => {
    let index = 0;
    setDisplayedText("");
    setIsTyping(true);
    const intervalId = setInterval(() => {
      index++;
      setDisplayedText(fullText.substring(0, index));
      if (index >= fullText.length) {
        clearInterval(intervalId);
        setIsTyping(false);
      }
    }, 30); // 30ms per char
    return () => clearInterval(intervalId);
  }, [currentNodeId, fullText]);

  const handleChoice = (choice: Choice) => {
    if (isTyping) return; // Prevent choice while typing
    // Add current text and choice to history
    setHistory((prev) => [
      ...prev,
      {
        type: "text",
        content: currentNode.text,
      },
      {
        type: "choice",
        content: `> COMMAND SELECTED: ${choice.text}`,
      },
    ]);
    // Move to next node
    setCurrentNodeId(choice.nextNodeId);
  };

  const handleRestart = () => {
    setHistory([]);
    setCurrentNodeId("start");
  };
  return (
    <div className="flex flex-col min-h-full text-xl md:text-2xl font-vt323 leading-relaxed max-w-3xl mx-auto relative">
      {/* header */}
      <div className="border-b-2 border-terminal-color pb-2 mb-6 flex justify-between items-center opacity-80">
        <span> // TERMINAL_ACCESS_V17</span>
        <div className="flex items-center gap-4">
          <span>{new Date().toLocaleTimeString()}</span>
          {onExit && (
            <button
              onClick={onExit}
              className="flex items-center gap-1 hover:bg-terminal-color hover:text-black px-2 py-0.5 text-sm transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              EXIT
            </button>
          )}
        </div>
      </div>

      {/* history log */}
      <div className="space-y-6 mb-6 opacity-70">
        {history.map((item, idx) => (
          <div
            key={idx}
            className={item.type === "choice" ? "text-[#ffcc00] font-bold" : ""}
          >
            {item.content}
          </div>
        ))}
      </div>

      {/* Current Active Text */}
      <div className="mb-6 min-h-25">
        <span className="typing-text">{displayedText}</span>
        {isTyping && <span className="cursor"></span>}
      </div>

      {/* Choices Area */}
      {!isTyping && !currentNode.isEnd && (
        <div className="mt-4 space-y-2 animate-in fade-in duration-500">
          <div className="mb-2 text-sm opacity-80">AWAITING INPUT:</div>
          {currentNode.choices?.map((choice, idx) => (
            <button
              key={choice.id}
              onClick={() => handleChoice(choice)}
              className="terminal-choice w-full text-left group flex items-start focus:outline-none"
            >
              <span className="mr-3 opacity-80 group-hover:opacity-100">
                [{idx + 1}]
              </span>
              <span className="group-hover:underline decoration-2 underline-offset-4">
                {choice.text}
              </span>
            </button>
          ))}
        </div>
      )}

      {/* End State */}
      {!isTyping && currentNode.isEnd && (
        <div className="mt-8 border-t-2 border-terminal-color pt-4 animate-in fade-in duration-1000">
          <p className="mb-4">SESSION TERMINATED.</p>
          <div className="flex gap-4">
            <button
              onClick={handleRestart}
              className="terminal-choice inline-block hover:bg-#ffb000 hover:text-black px-2 py-1"
            >
              [ REBOOT SYSTEM ]
            </button>
            {onExit && (
              <button
                onClick={onExit}
                className="terminal-choice inline-block hover:bg-#ffb000 hover:text-black px-2 py-1"
              >
                [ RETURN TO HUB ]
              </button>
            )}
          </div>
        </div>
      )}

      {/* Invisible element to scroll to */}
      <div ref={bottomRef} className="h-4" />
    </div>
  );
};

export default EndersGame;
