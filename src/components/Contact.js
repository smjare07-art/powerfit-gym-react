function Contact() {

  const submitForm = () => {
    alert("Thank you for joining PowerFit Gym 💪");
  };

  return (
    <section className="section dark" id="join">
      <h2 className="section-title">Join PowerFit Gym</h2>

      <div className="contact-box">
        <input type="text" placeholder="Your Name" />
        <input type="number" placeholder="Mobile Number" />
        <button onClick={submitForm}>Submit</button>
      </div>
    </section>
  );
}

export default Contact;
