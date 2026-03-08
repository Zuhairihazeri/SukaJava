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
        let simulatedOutput = "";
        const vars: Record<string, any> = {};

        // Helper to evaluate basic expressions (e.g., strings, numbers, variables, simple math)
        const evaluateExpression = (expr: string): any => {
          expr = expr.trim();
          if (!expr) return "";
          
          // String literal
          if (expr.startsWith('"') && expr.endsWith('"')) {
            return expr.slice(1, -1);
          }
          
          // Number literal
          if (!isNaN(Number(expr))) {
            return Number(expr);
          }

          // Boolean literal
          if (expr === 'true') return true;
          if (expr === 'false') return false;

          // Variable
          if (vars[expr] !== undefined) {
            return vars[expr];
          }

          // String Concatenation or simple math
          if (expr.includes('+') || expr.includes('<') || expr.includes('>')) {
             try {
               // A very basic, safe evaluator for the simulated environment
               // We replace known variables with their values before evaluating
               let safeExpr = expr;
               for (const key in vars) {
                 const regex = new RegExp(`\\b${key}\\b`, 'g');
                 safeExpr = safeExpr.replace(regex, JSON.stringify(vars[key]));
               }
               // eslint-disable-next-line no-eval
               return eval(safeExpr); 
             } catch (e) {
               return expr; 
             }
          }

          // Method calls like txt.length() or txt.toUpperCase()
          if (expr.includes('.')) {
             const [varName, method] = expr.split('.');
             if (vars[varName] !== undefined && typeof vars[varName] === 'string') {
               if (method === 'length()') return vars[varName].length;
               if (method === 'toUpperCase()') return vars[varName].toUpperCase();
               if (method === 'toLowerCase()') return vars[varName].toLowerCase();
             }
          }

          return expr; // Fallback
        };

        // Advanced Line-by-Line Parser
        const lines = code.split('\n');
        let inIfBlock = false;
        let skipIfBlock = false;
        let inElseBlock = false;
        let skipElseBlock = false;
        
        let inWhileBlock = false;
        let whileCondition = "";
        let whileBlockLines: string[] = [];

        for (let i = 0; i < lines.length; i++) {
          let line = lines[i].trim();
          if (!line || line.startsWith('//') || line.startsWith('public class') || line.startsWith('public static void main') || line === '}' || line === '{') continue;

          // Handle block ends
          if (line === '}') {
            if (inIfBlock) { inIfBlock = false; skipIfBlock = false; continue; }
            if (inElseBlock) { inElseBlock = false; skipElseBlock = false; continue; }
            if (inWhileBlock) {
               // Execute while loop
               let loopSafety = 0;
               while (evaluateExpression(whileCondition) && loopSafety < 100) {
                 loopSafety++;
                 for (const wLine of whileBlockLines) {
                   processStatement(wLine);
                 }
               }
               if (loopSafety >= 100) simulatedOutput += "ERROR: INFINITE LOOP DETECTED\n";
               inWhileBlock = false;
               whileCondition = "";
               whileBlockLines = [];
               continue;
            }
          }

          // Skip execution if inside a false block
          if (skipIfBlock || skipElseBlock) {
             if (line.includes('} else {') || line.includes('} else')) {
                skipIfBlock = false;
                inElseBlock = true;
                skipElseBlock = evaluateExpression(lines[i-1].match(/if\s*\((.*?)\)/)?.[1] || "true"); // Skip else if 'if' was true
             }
             continue;
          }

          // Handle IF statement
          if (line.startsWith('if')) {
            const conditionMatch = line.match(/if\s*\((.*?)\)/);
            if (conditionMatch) {
              const conditionResult = evaluateExpression(conditionMatch[1]);
              inIfBlock = true;
              skipIfBlock = !conditionResult;
            }
            continue;
          }

          // Handle ELSE statement
          if (line.includes('else {') || line === 'else') {
             inElseBlock = true;
             skipElseBlock = !skipIfBlock; // Only run else if we skipped the if block
             continue;
          }

          // Handle WHILE loop statement
          if (line.startsWith('while')) {
            const conditionMatch = line.match(/while\s*\((.*?)\)/);
            if (conditionMatch) {
               inWhileBlock = true;
               whileCondition = conditionMatch[1];
            }
            continue;
          }

          // Collect lines for while loop
          if (inWhileBlock) {
             whileBlockLines.push(line);
             continue;
          }

          // Process normal statements
          function processStatement(stmt: string) {
            // Variable Declaration & Assignment
            const varRegex = /(String|int|float|boolean|char)\s+([a-zA-Z0-9_]+)\s*=\s*(.*?);/;
            const varMatch = stmt.match(varRegex);
            if (varMatch) {
              vars[varMatch[2]] = evaluateExpression(varMatch[3]);
              return;
            }
            
            // Variable Re-assignment / Increment (e.g. i++;)
            if (stmt.includes('++')) {
               const v = stmt.replace('++', '').replace(';', '').trim();
               if (vars[v] !== undefined) vars[v]++;
               return;
            }
            
            if (stmt.includes('--')) {
               const v = stmt.replace('--', '').replace(';', '').trim();
               if (vars[v] !== undefined) vars[v]--;
               return;
            }

            const assignRegex = /([a-zA-Z0-9_]+)\s*=\s*(.*?);/;
            const assignMatch = stmt.match(assignRegex);
            if (assignMatch && vars[assignMatch[1]] !== undefined) {
               vars[assignMatch[1]] = evaluateExpression(assignMatch[2]);
               return;
            }

            // Print / Println
            const printRegex = /System\.out\.print(ln)?\s*\((.*?)\)\s*;/;
            const printMatch = stmt.match(printRegex);
            if (printMatch) {
              const isPrintln = printMatch[1] === "ln";
              const content = evaluateExpression(printMatch[2]);
              simulatedOutput += content + (isPrintln ? "\n" : "");
              return;
            }
          }

          processStatement(line);
        }

        if (!simulatedOutput) {
          setOutput("ERROR: NO OUTPUT GENERATED OR SYNTAX ERROR");
        } else {
          setOutput(simulatedOutput.trimEnd());
        }

      } catch (err) {
        setOutput("ERROR: SYNTAX BREACH DETECTED - CHECK YOUR JAVA CODE");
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
