import { useState } from "react";
import SectionTitle from "./SectionTitle.jsx";
import { profile } from "../data/portfolioData.js";

// Contact section with a form that checks the input before "sending"
function Contact() {
  // Values typed by the user
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  // Error messages for each field
  const [errors, setErrors] = useState({});
  // true after a successful submit
  const [submitted, setSubmitted] = useState(false);

  // Called every time the user types in any field
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
    setSubmitted(false);
  };

  // Returns an object with error messages (empty object = no errors)
  const validate = () => {
    const newErrors = {};
    if (formData.name.trim() === "") {
      newErrors.name = "Please enter your name";
    }
    if (formData.email.trim() === "") {
      newErrors.email = "Please enter your email";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (formData.message.trim().length < 10) {
      newErrors.message = "Message should be at least 10 characters";
    }
    return newErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault(); // stop the page from reloading

    const foundErrors = validate();
    setErrors(foundErrors);

    // Only continue if there are no errors
    if (Object.keys(foundErrors).length === 0) {
      // Opens the user's email app with the message filled in.
      // (A real backend / EmailJS can be added here later.)
      const subject = encodeURIComponent("Portfolio message from " + formData.name);
      const body = encodeURIComponent(formData.message + "\n\nFrom: " + formData.email);
      window.location.href = "mailto:" + profile.email + "?subject=" + subject + "&body=" + body;

      setSubmitted(true);
      setFormData({ name: "", email: "", message: "" }); // clear the form
    }
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <SectionTitle small="Get In Touch" title="Contact Me" />

        <div className="contact-inner">
          {/* Left: contact information */}
          <div className="contact-info">
            <h3>Let's work together</h3>
            <p>Have a project in mind or just want to say hi? Send me a message.</p>
            <ul>
              <li>📧 {profile.email}</li>
              <li>📞 {profile.phone}</li>
              <li>📍 {profile.location}</li>
            </ul>
            <div className="socials">
              {profile.socials.map((social) => (
                <a key={social.label} href={social.url} target="_blank" rel="noreferrer">
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          {/* Right: the form */}
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
            />
            {errors.name && <p className="error">{errors.name}</p>}

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <p className="error">{errors.email}</p>}

            <textarea
              name="message"
              rows="5"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
            ></textarea>
            {errors.message && <p className="error">{errors.message}</p>}

            <button type="submit" className="btn">Send Message</button>

            {submitted && <p className="success">Thank you! Your email app has opened.</p>}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
