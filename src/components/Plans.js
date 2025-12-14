import basicImg from "../assets/plans/basic-plan.jpg";
import premiumImg from "../assets/plans/premium-plan.jpg";
import eliteImg from "../assets/plans/elite-plan.png";

function Plans() {
  return (
    <section className="section dark" id="plans">
      <h2 className="section-title">Membership Plans</h2>

      <div className="plans-wrapper">

        {/* Basic */}
        <div className="plan-card">
          <img src={basicImg} alt="Basic Plan" />
          <h3>Basic</h3>
          <p className="plan-price">₹999 / Month</p>
          <ul>
            <li>✔ Gym Access</li>
            <li>✔ Basic Equipment</li>
            <li>✖ Personal Trainer</li>
          </ul>
          <button>Choose Plan</button>
        </div>

        {/* Premium */}
        <div className="plan-card popular-plan">
          <span className="badge">Most Popular</span>
          <img src={premiumImg} alt="Premium Plan" />
          <h3>Premium</h3>
          <p className="plan-price">₹1999 / Month</p>
          <ul>
            <li>✔ Gym + Cardio</li>
            <li>✔ Personal Trainer</li>
            <li>✔ Diet Guidance</li>
          </ul>
          <button>Choose Plan</button>
        </div>

        {/* Elite */}
        <div className="plan-card">
          <img src={eliteImg} alt="Elite Plan" />
          <h3>Elite</h3>
          <p className="plan-price">₹2999 / Month</p>
          <ul>
            <li>✔ All Access</li>
            <li>✔ 1-to-1 Trainer</li>
            <li>✔ Custom Diet Plan</li>
          </ul>
          <button>Choose Plan</button>
        </div>

      </div>
    </section>
  );
}

export default Plans;
