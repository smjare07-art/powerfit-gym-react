import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Exercises from "./components/Exercises";
import Testimonials from "./components/Testimonials";
import Plans from "./components/Plans";
import BMI from "./components/BMI";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      {/* Home */}
      <Hero />

      {/* Exercises */}
      <Exercises />

      {/* Testimonials */}
      <Testimonials />

      {/* Plans */}
      <Plans />

      {/* BMI Calculator */}
      <BMI />

      {/* Join / Contact */}
      <Contact />

      {/* Footer */}
      <Footer />
    </>
  );
}

export default App;
