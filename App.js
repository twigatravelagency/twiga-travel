import { useState } from "react";

export default function TravelAgencyWebsite() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    package: "Kilimanjaro Safari",
    date: "",
    travelers: 1,
  });

  const [submitted, setSubmitted] = useState(false);
  const [bookingRef, setBookingRef] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const ref = "TWG-" + Math.floor(Math.random() * 1000000);
    setBookingRef(ref);
    setSubmitted(true);
  };

  const whatsappMessage = encodeURIComponent(
    `Hello, I want to confirm my booking. Ref: ${bookingRef}. Name: ${form.name}, Package: ${form.package}, Date: ${form.date}, Travelers: ${form.travelers}`
  );

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1>Twiga Travel Agency 🌍✈️</h1>

      {!submitted ? (
        <form onSubmit={handleSubmit}>
          <input name="name" placeholder="Name" onChange={handleChange} required />
          <input name="phone" placeholder="Phone" onChange={handleChange} required />
          <input type="date" name="date" onChange={handleChange} required />
          <button type="submit">Book</button>
        </form>
      ) : (
        <div>
          <h2>Booking Confirmed 🎉</h2>
          <p>Ref: {bookingRef}</p>
          <a href={`https://wa.me/255700000000?text=${whatsappMessage}`}>
            Confirm on WhatsApp
          </a>
        </div>
      )}
    </div>
  );
}
