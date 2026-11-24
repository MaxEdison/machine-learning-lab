
import { useState } from "react";

const algorithms = [
  {
    name: "ID3",
    fullName: "Iterative Dichotomiser 3",
    criterion: "Information Gain",
    description:
      "A decision tree algorithm that selects features based on Information Gain.",
    year: "1986",
    difficulty: "Foundational",
  },
  {
    name: "C4.5",
    fullName: "C4.5 Decision Tree",
    criterion: "Gain Ratio",
    description:
      "An extension of ID3 that supports continuous attributes and missing values.",
    year: "1993",
    difficulty: "Intermediate",
  },
  {
    name: "CART",
    fullName: "Classification and Regression Trees",
    criterion: "Gini / Squared Error",
    description:
      "Builds binary trees for both classification and regression tasks.",
    year: "1984",
    difficulty: "Foundational",
  },
  {
    name: "CHAID",
    fullName: "Chi-square Automatic Interaction Detection",
    criterion: "Chi-square Test",
    description:
      "Uses statistical significance tests to determine feature splits.",
    year: "1980",
    difficulty: "Intermediate",
  },
  {
    name: "Conditional Inference Trees",
    fullName: "Statistical Inference Trees",
    criterion: "Statistical Tests",
    description:
      "Uses statistical testing to reduce selection bias in split decisions.",
    year: "2006",
    difficulty: "Advanced",
  },
];

function AlgorithmLibrary() {
  const [selected, setSelected] = useState<string | null>(null);

  const current = algorithms.find(
    (algorithm) => algorithm.name === selected
  );

  if (current) {
    return (
      <section className="content">
        <button
          className="primary-button"
          onClick={() => setSelected(null)}
        >
          ← Back to Algorithms
        </button>

        <p className="eyebrow">ALGORITHM DOCUMENTATION</p>
        <h1>{current.name}</h1>
        <h3>{current.fullName}</h3>

        <p className="description">
          {current.description}
        </p>

        <div className="module-grid">
          <article className="module-card">
            <span>01</span>
            <h3>Introduction</h3>
            <p>History, motivation and core concepts.</p>
          </article>
          <article className="module-card">
            <span>02</span>
            <h3>Mathematical Foundation</h3>
            <p>Splitting criterion: {current.criterion}</p>
          </article>
          <article className="module-card">
            <span>03</span>
            <h3>Working Mechanism</h3>
            <p>Step-by-step algorithm explanation.</p>
          </article>
          <article className="module-card">
            <span>04</span>
            <h3>Implementation</h3>
            <p>Python and NumPy implementation.</p>
          </article>
          <article className="module-card">
            <span>05</span>
            <h3>Advantages & Limitations</h3>
            <p>Strengths, weaknesses and assumptions.</p>
          </article>
          <article className="module-card">
            <span>06</span>
            <h3>References</h3>
            <p>Original papers and research sources.</p>
          </article>
        </div>
      </section>
    );
  }

  return (
    <section className="content">
      <p className="eyebrow">DECISION TREE LAB / LIBRARY</p>
      <h1>Decision Tree Algorithms</h1>
      <p className="description">
        Explore the theory, mathematics and implementation
        of tree-based learning algorithms.
      </p>

      <div className="module-grid">
        {algorithms.map((algorithm) => (
          <article
            className="module-card algorithm-card"
            key={algorithm.name}
            onClick={() => setSelected(algorithm.name)}
          >
            <span>{algorithm.difficulty}</span>
            <h3>{algorithm.name}</h3>
            <p>{algorithm.fullName}</p>
            <p>{algorithm.description}</p>
            <strong>{algorithm.criterion}</strong>
            <p>Published: {algorithm.year}</p>
            <button className="primary-button">
              Explore Algorithm →
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default AlgorithmLibrary;
