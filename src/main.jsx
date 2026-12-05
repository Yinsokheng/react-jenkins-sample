import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const steps = ['Check out the React repository', 'Review the SonarQube scan', 'Build the Docker image'];

function ReleaseChecklist() {
  const [checked, setChecked] = useState([]);
  function toggle(step) {
    setChecked(previous => previous.includes(step)
      ? previous.filter(item => item !== step)
      : [...previous, step]);
  }

  return (
    <main>
      <h1>Release checklist</h1>
      <p aria-live="polite">{checked.length} of {steps.length} tasks complete</p>
      <progress aria-label="Checklist progress" max={steps.length} value={checked.length} />
      <ul>
        {steps.map(step => (
          <li key={step}>
            <label>
              <input type="checkbox" checked={checked.includes(step)} onChange={() => toggle(step)} />
              {step}
            </label>
          </li>
        ))}
      </ul>
      <button disabled={!checked.length} onClick={() => setChecked([])}>Reset checklist</button>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<ReleaseChecklist />);
