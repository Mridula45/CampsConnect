import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/CreateEvent.css";

function CreateEvent() {

  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (
      !title ||
      !date ||
      !location ||
      !description
    ) {
      alert("Please fill all fields");
      return;
    }

    try {

      await axios.post(
        "http://localhost:5000/api/events",
        {
          title,
          date,
          location,
          description
        }
      );

      alert("Event Added Successfully!");

      navigate("/events");

    } catch (error) {

      console.log(error);

      alert("Failed to add event");
    }
  };

  return (
    <div className="create-event-page">

      <div className="create-event-card">

        <h1>Create Event</h1>

        <p>
          Add a new campus event for students.
        </p>

        <form
          className="create-event-form"
          onSubmit={handleSubmit}
        >

          <input
            type="text"
            placeholder="Event Title"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
          />

          <input
            type="date"
            value={date}
            onChange={(e) =>
              setDate(e.target.value)
            }
          />

          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) =>
              setLocation(e.target.value)
            }
          />

          <textarea
            placeholder="Event Description"
            value={description}
            onChange={(e) =>
              setDescription(e.target.value)
            }
          />

          <input
            type="file"
            accept="image/*"
            onChange={(e) =>
              setImage(e.target.files[0])
            }
          />

          {image && (
            <img
              src={URL.createObjectURL(image)}
              alt="Preview"
              className="image-preview"
            />
          )}

          <button
            type="submit"
            className="create-event-btn"
          >
            Create Event
          </button>

        </form>

      </div>

    </div>
  );
}

export default CreateEvent;