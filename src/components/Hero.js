function Hero() {
  const scrollToJoin = () => {
    document.getElementById("join").scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="hero" id="home">
      <h2 className="fade-in">Build Your Body</h2>
      <p className="fade-in-delay">
        Daily Workout • Strong Life
      </p>
      <button className="pulse" onClick={scrollToJoin}>
        Join Now
      </button>
    </section>
  );
}

export default Hero;
