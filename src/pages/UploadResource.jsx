import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/UploadResource.css";

function UploadResource() {

  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        "http://localhost:5000/api/resources",
        {
          title,
          subject,
          description,
        }
      );

      alert("Resource Uploaded!");

      navigate("/resources");

    } catch (error) {

      alert("Upload Failed");

    }
  };

  return (
    <div className="upload-resource-page">

      <div className="upload-resource-card">

        <h1>Upload Resource</h1>

        <form
          className="upload-resource-form"
          onSubmit={handleSubmit}
        >

          <input
            type="text"
            placeholder="Resource Title"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
          />

          <input
            type="text"
            placeholder="Subject"
            value={subject}
            onChange={(e) =>
              setSubject(e.target.value)
            }
          />

          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) =>
              setDescription(e.target.value)
            }
          />

          <button type="submit">
            Upload Resource
          </button>

        </form>

      </div>

    </div>
  );
}

export default UploadResource;