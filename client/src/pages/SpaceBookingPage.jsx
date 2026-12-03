import { useState } from "react";

export default function SpaceBookingPage() {
  const [form, setForm] = useState({
    space: "",
    date: "",
    startTime: "",
    endTime: "",
  });
  const [message, setMessage] = useState("");

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
    setMessage("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (form.endTime <= form.startTime) {
      setMessage("End time must be later than start time.");
      return;
    }

    setMessage(
      "Your booking details are valid. A backend booking endpoint is required to save the booking."
    );
  }

  return (
    <main className="booking-page">
      <h1>Book a study space</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="space">Choose a space</label>
        <select id="space" name="space" value={form.space} onChange={handleChange} required>
          <option value="">Select a space</option>
          <option value="Study room">Study room</option>
          <option value="Group study room">Group study room</option>
          <option value="Silent workspace">Silent workspace</option>
        </select>

        <label htmlFor="date">Date</label>
        <input
          id="date"
          name="date"
          type="date"
          min={new Date().toISOString().split("T")[0]}
          value={form.date}
          onChange={handleChange}
          required
        />

        <label htmlFor="startTime">Start time</label>
        <input id="startTime" name="startTime" type="time" value={form.startTime} onChange={handleChange} required />

        <label htmlFor="endTime">End time</label>
        <input id="endTime" name="endTime" type="time" value={form.endTime} onChange={handleChange} required />

        <button type="submit">Submit booking</button>
      </form>
      {message && <p role="status">{message}</p>}
    </main>
  );
}
