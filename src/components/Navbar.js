function Navbar() {

  const scrollTo = (id) => {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="navbar">
      <h1>PowerFit Gym</h1>
      <ul>
        <li onClick={() => scrollTo("home")}>Home</li>
        <li onClick={() => scrollTo("exercise")}>Exercises</li>
        <li onClick={() => scrollTo("plans")}>Plans</li>
        <li onClick={() => scrollTo("join")}>Join</li>
      </ul>
    </nav>
  );
}

export default Navbar;
