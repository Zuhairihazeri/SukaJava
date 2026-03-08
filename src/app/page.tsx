"use client";

import { useState } from "react";
import { LEVELS, Level } from "@/constants/levels";

export default function Home() {
  const [currentLevel, setCurrentLevel] = useState<Level>(LEVELS[0]);
  const [code, setCode] = useState(LEVELS[0].initialCode);
  const [output, setOutput] = useState("");
  const [isCompiling, setIsCompiling] = useState(false);

  const selectLevel = (lvl: Level) => {
    setCurrentLevel(lvl);
    setCode(lvl.initialCode);
    setOutput("");
  };

  const nextLevel = () => {
    const nextLvl = LEVELS.find(l => l.id === currentLevel.id + 1);
    if (nextLvl) selectLevel(nextLvl);
  };

  const prevLevel = () => {
    const prevLvl = LEVELS.find(l => l.id === currentLevel.id - 1);
    if (prevLvl) selectLevel(prevLvl);
  };

  const runCode = () => {
    setIsCompiling(true);
    setTimeout(() => {
      setIsCompiling(false);
      
      try {
        // 1. Extract all variable declarations
        const vars: Record<string, string> = {};
        const varRegex = /(?:String|int|float|boolean|char)\s+([a-zA-Z0-9_]+)\s*=\s*(.*?);/g;
        let varMatch;
        while ((varMatch = varRegex.exec(code)) !== null) {
          let value = varMatch[2].trim();
          if (value.startsWith("\"") && value.endsWith("\"")) value = value.slice(1, -1);
          vars[varMatch[1]] = value;
        }

        // 2. Find and "execute" all println calls
        const printlnRegex = /System\.out\.println\s*\((.*?)\)\s*;/g;
        const matches = [...code.matchAll(printlnRegex)];
        
        if (matches.length === 0) {
          setOutput("ERROR: NO OUTPUT COMMANDS DETECTED");
          return;
        }

        const simulatedOutput = matches.map(m => {
          const content = m[1].trim();
          
          // Case: String literal "..."
          if (content.startsWith("\"") && content.endsWith("\"")) {
            return content.slice(1, -1);
          }
          
          // Case: Variable or Number/Boolean literal
          if (vars[content] !== undefined) return vars[content];
          
          // Case: Concatenation (simple "Hello " + name)
          if (content.includes("+")) {
            return content.split("+").map(part => {
              const p = part.trim();
              if (p.startsWith("\"") && p.endsWith("\"")) return p.slice(1, -1);
              return vars[p] || p;
            }).join("");
          }

          return content;
        }).join("\n");

        setOutput(simulatedOutput);

        // 3. Check if the output matches the goal
        const isGoalMet = simulatedOutput.toLowerCase().replace(/\s/g, "") === 
                         currentLevel.expectedOutput.toLowerCase().replace(/\s/g, "");
        
        if (!isGoalMet && currentLevel.id === 0 && simulatedOutput.toLowerCase().includes("helloworld")) {
          // Special case for Level 0 success
        } else if (!isGoalMet) {
          // Optional: Add a subtle hint that output doesn't match the level goal
          console.log("Mission Goal Not Yet Met");
        }
      } catch (err) {
        setOutput("ERROR: SYNTAX BREACH DETECTED");
      }
    }, 1000);
  };

  return (
    <div className="app-container">
      {/* 1. Left Sidebar (W3 Style) */}
      <aside className="sidebar">
        <div className="sidebar-title">SUKAJAVA TUTORIAL</div>
        {LEVELS.map((lvl) => (
          <button
            key={lvl.id}
            onClick={() => selectLevel(lvl)}
            className={`nav-link ${currentLevel.id === lvl.id ? 'active' : ''}`}
          >
            {lvl.id}. {lvl.title}
          </button>
        ))}
      </aside>

      {/* 2. Main Content (W3 Style) */}
      <main className="main-tutorial">
        <div className="nav-buttons">
          <button onClick={prevLevel} disabled={currentLevel.id === 0} className="btn-nav">&lt; PREV</button>
          <button onClick={nextLevel} disabled={currentLevel.id === LEVELS.length - 1} className="btn-nav">NEXT &gt;</button>
        </div>

        <h1 className="lesson-title">{currentLevel.title}</h1>
        
        <p className="tutorial-para">
          {currentLevel.briefing}
        </p>

        <div className="example-box">
          <span className="example-label">EXAMPLE BLUEPRINT:</span>
          <div className="code-block">
            {currentLevel.blueprint}
          </div>
        </div>

        <div className="exercise-box">
          <h2 style={{fontSize: '12px', marginBottom: '15px', color: '#33ff66'}}>JAVA EXERCISE:</h2>
          <p style={{fontSize: '8px', lineHeight: '1.8', marginBottom: '20px'}}>
            {currentLevel.exercise}
          </p>
          <div style={{color: '#888', fontSize: '6px', fontStyle: 'italic'}}>
            (Write your solution in the terminal on the right &gt;&gt;)
          </div>
        </div>
      </main>

      {/* 3. Hacker Editor (Right Side) */}
      <section className="hacker-terminal">
        <div className="terminal-header">TERMINAL // SOURCE_CODE.JAVA</div>
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="terminal-editor"
          spellCheck={false}
        />
        <div className="terminal-footer">
          <div style={{color: '#444', fontSize: '8px', marginBottom: '10px', textTransform: 'uppercase'}}>Output Console:</div>
          <div style={{color: output.includes("ERROR") ? "#ff4444" : "#33ff66"}}>
            {isCompiling ? "BREACHING MAINFRAME..." : (output || "Waiting for user exploit...")}
          </div>
        </div>
        <button onClick={runCode} className="btn-execute" disabled={isCompiling}>
          {isCompiling ? "..." : "EXECUTE BREACH"}
        </button>
      </section>
    </div>
  );
}
