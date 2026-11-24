
import { useState } from "react";

function entropy(counts: number[]) {
  const total = counts.reduce((a, b) => a + b, 0);

  if (total === 0) return 0;

  return counts.reduce((result, count) => {
    if (count === 0) return result;

    const p = count / total;
    return result - p * Math.log2(p);
  }, 0);
}

function gini(counts: number[]) {
  const total = counts.reduce((a, b) => a + b, 0);

  if (total === 0) return 0;

  return 1 - counts.reduce((sum, count) => {
    const p = count / total;
    return sum + p * p;
  }, 0);
}

function ImpurityCalculator() {
  const [leftA, setLeftA] = useState(8);
  const [leftB, setLeftB] = useState(2);
  const [rightA, setRightA] = useState(1);
  const [rightB, setRightB] = useState(9);

  const left = [leftA, leftB];
  const right = [rightA, rightB];

  const parent = [
    leftA + rightA,
    leftB + rightB,
  ];

  const total = parent.reduce((a, b) => a + b, 0);
  const leftTotal = leftA + leftB;
  const rightTotal = rightA + rightB;

  const parentEntropy = entropy(parent);
  const weightedEntropy =
    total === 0
      ? 0
      : (leftTotal / total) * entropy(left) +
        (rightTotal / total) * entropy(right);

  const informationGain = parentEntropy - weightedEntropy;

  const parentGini = gini(parent);
  const weightedGini =
    total === 0
      ? 0
      : (leftTotal / total) * gini(left) +
        (rightTotal / total) * gini(right);

  const giniGain = parentGini - weightedGini;

  function updateValue(
    setter: (value: number) => void,
    value: string
  ) {
    const parsed = Number(value);
    setter(
      value === "" ? 0 : Math.max(0, Math.floor(parsed))
    );
  }

  return (
    <div className="calculator">
      <div className="calc-heading">
        <div>
          <span className="tag">MATHEMATICAL FOUNDATIONS</span>
          <h1>Impurity Calculator</h1>
          <p>
            Explore how class distributions affect
            Decision Tree splitting criteria.
          </p>
        </div>
      </div>

      <div className="node-grid">
        <div className="node-card">
          <h3>Left Child Node</h3>

          <label>
            Class A
            <input
              type="number"
              min="0"
              value={leftA}
              onChange={(e) =>
                updateValue(setLeftA, e.target.value)
              }
            />
          </label>

          <label>
            Class B
            <input
              type="number"
              min="0"
              value={leftB}
              onChange={(e) =>
                updateValue(setLeftB, e.target.value)
              }
            />
          </label>
        </div>

        <div className="node-card">
          <h3>Right Child Node</h3>

          <label>
            Class A
            <input
              type="number"
              min="0"
              value={rightA}
              onChange={(e) =>
                updateValue(setRightA, e.target.value)
              }
            />
          </label>

          <label>
            Class B
            <input
              type="number"
              min="0"
              value={rightB}
              onChange={(e) =>
                updateValue(setRightB, e.target.value)
              }
            />
          </label>
        </div>
      </div>

      <div className="result-grid">
        <div className="result-card">
          <span>Parent Entropy</span>
          <strong>{parentEntropy.toFixed(4)}</strong>
        </div>

        <div className="result-card">
          <span>Information Gain</span>
          <strong>{informationGain.toFixed(4)}</strong>
        </div>

        <div className="result-card">
          <span>Parent Gini</span>
          <strong>{parentGini.toFixed(4)}</strong>
        </div>

        <div className="result-card">
          <span>Gini Gain</span>
          <strong>{giniGain.toFixed(4)}</strong>
        </div>
      </div>

      <div className="formula-card">
        <h3>How is Information Gain calculated?</h3>

        <p>
          Information Gain = Parent Entropy -
          Weighted Child Entropy
        </p>

        <p>
          Weighted Child Entropy ={" "}
          {weightedEntropy.toFixed(4)}
        </p>

        <p>
          Total Samples: {total}
        </p>

        <p>
          Left Node: {leftTotal} samples |
          Right Node: {rightTotal} samples
        </p>
      </div>
    </div>
  );
}

export default ImpurityCalculator;
