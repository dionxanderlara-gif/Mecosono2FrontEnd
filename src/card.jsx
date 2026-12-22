import React, { useState } from "react";
    
export default function card() {
  const [useButton, setUseButton] = useState(false);
  return (
    <>
    <div className="text">
            <h1 className="text1">Book Your Event.</h1>
           <p>The price will be dicussed privately</p>
    </div>

    <div className="card">
      <h1 className="ultra">Booking an Event</h1>

      <label for="name" onkeypress="myFunction()">Name:</label>
      <input type="text" id="name" name="name" required />

      <label className="occasion" onkeypress="myFunction()">Occasion:</label>
      <input type="text" id="occasion" name="occasion" required />

      <label for="time" onkeypress="myFunction()">Time:</label>
      <input type="time" id="time" name="time" required />

      <label for="date" onkeypress="myFunction()">Date:</label>
      <input type="date" id="date" name="date" required />

      <label for="address" onkeypress="myFunction()">Address:</label>
      <input type="text" id="address" name="address" required />
      <label for="email" onkeypress="myFunction()">Email/Phone Number:</label>
      <input type="email" id="email" name="email" required />

      <label for="message" >Message/Request:</label>
      <input type="text" id="Message/Request" name="message" required />

      <button onClick={() => setUseButton(true)} className="confirm">
        Confirm Booking
      </button>
      {useButton && (
        <div className="popup-overlay" onClick={() => setUseButton(false)}>
          <div className="popup-card" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setUseButton(false)}>
              &times;
            </button>

            <h1 className="ultra">Mecosono Booking Confirmation</h1>

            <h2 className="h2">Booking Details</h2>

            <p>Client's Name: John Doe</p>
            <p>Occasion: Birthday Party</p>
            <p>Time: 6:00 PM</p>
            <p>Date: 2023-07-15</p>
            <p>Address: 123 Main Street, Cityville</p>

            <p>Email/Phone Number: Not provided</p>
            <button className="action-btn1" onClick={() => setUseButton(false)}>
              Cancel
            </button>
            <button className="action-btn" onClick={() => setUseButton(false)}>
              Confirm
            </button>
          </div>
        </div>
      )}
    </div>
    </>
  );
}
