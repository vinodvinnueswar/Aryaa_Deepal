import React, { useState } from "react";

const RSVP = () => {
  const [form, setForm] = useState({
    name: "",
    guests: 1,
    attending: "yes",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="rsvpSection">

      <h2 className="rsvpTitle">RSVP</h2>

      <div className="rsvpCard">

        {!submitted ? (
          <form onSubmit={handleSubmit} className="rsvpForm">

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              onChange={handleChange}
            />

            <select name="guests" onChange={handleChange}>
              <option value="1">1 Guest</option>
              <option value="2">2 Guests</option>
              <option value="3">3 Guests</option>
              <option value="4">4 Guests</option>
            </select>

            <select name="attending" onChange={handleChange}>
              <option value="yes">Will Attend</option>
              <option value="no">Cannot Attend</option>
            </select>

            <textarea
              name="message"
              placeholder="Leave a blessing..."
              rows="4"
              onChange={handleChange}
            />

            <button type="submit" className="rsvpBtn">
              Confirm
            </button>

          </form>
        ) : (
          <div className="successMessage">
            <h3>Thank You ✨</h3>
            <p>
              Your response has been received.  
              We can’t wait to celebrate with you 💍
            </p>
          </div>
        )}

      </div>

    </section>
  );
};

export default RSVP;