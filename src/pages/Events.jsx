import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/Events.css";

function Events() {

  const [events, setEvents] = useState([]);

  useEffect(() => {

    const fetchEvents = async () => {

      try {

        const response = await axios.get(
          "http://localhost:5000/api/events"
        );

        setEvents(response.data);

      } catch (error) {

        console.log("Error fetching events:", error);

      }
    };

    fetchEvents();

  }, []);

  const getIcon = (title) => {

    if (title.includes("AI")) return "🤖";

    if (title.includes("Hackathon")) return "💻";

    if (title.includes("Web")) return "🌐";

    if (title.includes("Workshop")) return "🛠️";

    if (title.includes("Tech")) return "⚙️";

    if (title.includes("Coding")) return "👨‍💻";

    if (title.includes("Data")) return "📊";
     if (title.includes("Cloud")) return "☁️";
     if (title.includes("Cybersecurity")) return "🔒";
     if (title.includes("Ideathon")) return "💡";
    return "📅";
  };
const formatDate = (dateString) => {

  const date = new Date(dateString);

  return date.toLocaleDateString(
    "en-GB",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );
};
  return (
    <div className="events-page">

      <h1 className="events-title">
        Upcoming Events
      </h1>

      <p className="events-subtitle">
        Discover workshops, hackathons and campus activities.
      </p>

      <div className="events-grid">

        {events.map((event) => (

          <div
            className="event-card"
            key={event.id}
          >

            <div className="event-icon">
              {getIcon(event.title)}
            </div>

            <h2>{event.title}</h2>

           <p>{formatDate(event.date)}</p>

            <p>{event.location}</p>

            {event.description && (
  <p>{event.description}</p>
)}

            <button
  onClick={async () => {

    try {

      const userEmail =
        localStorage.getItem(
          "userEmail"
        );

      await axios.post(
        "http://localhost:5000/api/register-event",
        {
          userEmail,
          eventId: event.id,
        }
      );

      alert(
        "Registered Successfully!"
      );

    } catch (error) {

      alert(
        "Registration Failed"
      );
    }
  }}
>
  Register
</button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Events;