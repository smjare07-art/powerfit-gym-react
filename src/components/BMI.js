import { useState } from "react";

function BMI() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [status, setStatus] = useState("");

  const calculateBMI = () => {
    if (!weight || !height) {
      alert("Please enter weight and height");
      return;
    }

    const h = height / 100;
    const value = (weight / (h * h)).toFixed(1);
    setBmi(value);

    if (value < 18.5) setStatus("Underweight");
    else if (value < 25) setStatus("Normal");
    else if (value < 30) setStatus("Overweight");
    else setStatus("Obese");
  };

  return (
    <section className="section" id="bmi">
      <h2 className="section-title">BMI Calculator</h2>

      <div className="bmi-card">
        <input
          type="number"
          placeholder="Weight (kg)"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />

        <input
          type="number"
          placeholder="Height (cm)"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
        />

        <button onClick={calculateBMI}>Calculate BMI</button>

        {bmi && (
          <div className={`bmi-result ${status.toLowerCase()}`}>
            <h3>Your BMI: {bmi}</h3>
            <p>Status: {status}</p>
          </div>
        )}
      </div>
    </section>
  );
}

export default BMI;
