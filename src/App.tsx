
import { useState } from "react";
import "./App.css";

import ImpurityCalculator from "./components/ImpurityCalculator";
import AlgorithmLibrary from "./components/AlgorithmLibrary";

const sections = [
  "Overview",
  "Mathematical Foundations",
  "Algorithms",
  "Interactive Playground",
  "Experiments",
  "Benchmarks",
  "Implementations",
];

function App() {
  const [activeSection, setActiveSection] = useState("Overview");

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">◈</span>
          <div>
            <h2>ML LAB</h2>
            <small>Research Workspace</small>
          </div>
        </div>

        <p className="nav-label">WORKSPACE</p>

        <nav>
          {sections.map((section) => (
            <button
              key={section}
              className={
                activeSection === section
                  ? "nav-item active"
                  : "nav-item"
              }
              onClick={() => setActiveSection(section)}
            >
              {section}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <p>ACTIVE PROJECT</p>
          <strong>Decision Tree Lab</strong>
          <small>Machine Learning Research</small>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <span>Machine Learning Lab / {activeSection}</span>
          <span className="status">● Research Mode</span>
        </header>

        {/* OVERVIEW */}
        {activeSection === "Overview" && (
          <section className="content">
            <p className="eyebrow">
              MACHINE LEARNING / RESEARCH
            </p>

            <h1>Explore Machine Learning</h1>

            <p className="description">
              Understand the mathematics. Implement the algorithms.
              Run experiments. Analyze results.
            </p>

            <div className="featured">
              <div>
                <span className="tag">
                  CURRENT RESEARCH PROJECT
                </span>

                <h2>Decision Tree Lab</h2>

                <p>
                  From mathematical foundations to ensemble learning.
                </p>

                <button
                  className="primary-button"
                  onClick={() =>
                    setActiveSection("Mathematical Foundations")
                  }
                >
                  Explore Project →
                </button>
              </div>
            </div>
          </section>
        )}

        {/* MATHEMATICAL FOUNDATIONS */}
        {activeSection === "Mathematical Foundations" && (
          <section className="content">
            <ImpurityCalculator />
          </section>
        )}

        {/* ALGORITHM LIBRARY */}
        {activeSection === "Algorithms" && (
          <AlgorithmLibrary />
        )}

        {/* OTHER MODULES */}
        {activeSection === "Interactive Playground" && (
          <section className="content">
            <p className="eyebrow">DECISION TREE LAB</p>
            <h1>Interactive Playground</h1>
            <p className="description">
              Interactive model experimentation will be developed here.
            </p>
          </section>
        )}

        {activeSection === "Experiments" && (
          <section className="content">
            <p className="eyebrow">DECISION TREE LAB</p>
            <h1>Experiments</h1>
            <p className="description">
              Run and analyze machine learning experiments.
            </p>
          </section>
        )}

        {activeSection === "Benchmarks" && (
          <section className="content">
            <p className="eyebrow">DECISION TREE LAB</p>
            <h1>Benchmarks</h1>
            <p className="description">
              Compare algorithms using benchmark datasets and metrics.
            </p>
          </section>
        )}

        {activeSection === "Implementations" && (
          <section className="content">
            <p className="eyebrow">DECISION TREE LAB</p>
            <h1>Implementations</h1>
            <p className="description">
              Explore Python and NumPy implementations.
            </p>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
