
import { useState } from 'react'

export default function App() {
  const [submitted, setSubmitted] = useState(false)
  const [bookingRef, setBookingRef] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setBookingRef('TWG-' + Math.floor(Math.random() * 1000000))
    setSubmitted(true)
  }

  return (
    <div className="container">
      <h1 className="title">Twiga Travel Agency 🌍✈️</h1>
      <p className="subtitle">
        Book Safaris, Flights & Adventures Easily
      </p>

      {!submitted ? (
        <div className="card">
          <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Full Name" required />
            <input type="tel" placeholder="Phone Number" required />
            <input type="email" placeholder="Email Address" />

            <select>
              <option>Kilimanjaro Safari</option>
              <option>Serengeti Adventure</option>
              <option>Zanzibar Beach Holiday</option>
            </select>

            <input type="date" required />
            <input type="number" min="1" placeholder="Travelers" />

            <button className="primary" type="submit">
              Create Booking
            </button>
          </form>
        </div>
      ) : (
        <div className="card">
          <h2>Booking Confirmed 🎉</h2>
          <p>Your Booking Reference:</p>
          <h3>{bookingRef}</h3>

          <a
            className="btn purple"
            href="https://checkout.flutterwave.com/"
            target="_blank"
          >
            Pay via Flutterwave
          </a>

          <a
            className="btn yellow"
            href="https://www.selcom.net/"
            target="_blank"
          >
            Pay via Mobile Money
          </a>

          <div className="bank">
            <strong>NMB Bank Transfer</strong>
            <p>Account Name: Twiga Travel Agency</p>
            <p>Account Number: 1234567890</p>
          </div>

          <a
            className="btn green"
            href="https://wa.me/255700000000"
            target="_blank"
          >
            Confirm via WhatsApp
          </a>
        </div>
      )}

      <div className="footer">
        © 2026 Twiga Travel Agency
      </div>
    </div>
  )
}
