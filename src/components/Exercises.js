import chestPushups from "../assets/exercises/chest_pushups.jpg";
import chestBench from "../assets/exercises/chest_benchpress.jpeg";
import chestFly from "../assets/exercises/chestfly.webp";

import biceps from "../assets/exercises/biceps.avif";
import triceps from "../assets/exercises/triceps.jpg";
import hammer from "../assets/exercises/hammer.jpg";

import squat from "../assets/exercises/squat.jpeg";
import lunges from "../assets/exercises/lunges.avif";
import legpress from "../assets/exercises/legpress.avif";

import plank from "../assets/exercises/plank.jpg";
import crunches from "../assets/exercises/crunches.jpg";
import legraises from "../assets/exercises/legraises.jpeg";

function Exercises() {
  return (
    <section className="section" id="exercise">
      <h2 className="section-title">Mini Gym Exercises</h2>

      <div className="cards">

        {/* Chest */}
        <div className="card slide-up">
          <h3>🏋️ Chest</h3>
          <img src={chestPushups} alt="Pushups" />
          <img src={chestBench} alt="Bench Press" />
          <img src={chestFly} alt="Chest Fly" />
          <p>Push-ups • Bench Press • Chest Fly</p>
        </div>

        {/* Arms */}
        <div className="card slide-up">
          <h3>💪 Arms</h3>
          <img src={biceps} alt="Biceps" />
          <img src={triceps} alt="Triceps" />
          <img src={hammer} alt="Hammer Curl" />
          <p>Biceps Curl • Triceps Dips • Hammer Curl</p>
        </div>

        {/* Legs */}
        <div className="card slide-up">
          <h3>🔥 Legs</h3>
          <img src={squat} alt="Squats" />
          <img src={lunges} alt="Lunges" />
          <img src={legpress} alt="Leg Press" />
          <p>Squats • Lunges • Leg Press</p>
        </div>

        {/* Core */}
        <div className="card slide-up">
          <h3>🧘 Core</h3>
          <img src={plank} alt="Plank" />
          <img src={crunches} alt="Crunches" />
          <img src={legraises} alt="Leg Raises" />
          <p>Plank • Crunches • Leg Raises</p>
        </div>

      </div>
    </section>
  );
}

export default Exercises;
