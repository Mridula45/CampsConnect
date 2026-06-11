import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/UploadResource.css";

function UploadResource() {

  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);
  

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (
      !title ||
      !subject ||
      !description ||
      !file
    ) {
      alert("Please fill all fields and select a PDF");
      return;
    }

    try {

      const formData = new FormData();

      formData.append("title", title);
      formData.append("subject", subject);
      formData.append("description", description);
      formData.append("file", file);

      await axios.post(
        "http://localhost:5000/api/resources",
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

      alert("Resource Uploaded Successfully!");

      navigate("/resources");

    } catch (error) {

      console.log(error);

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

          <input
            type="file"
            accept=".pdf"
            onChange={(e) =>
              setFile(e.target.files[0])
            }
          />

          {file && (
            <p>
              📄 {file.name}
            </p>
          )}

          <button type="submit">
            Upload Resource
          </button>

        </form>

      </div>

    </div>
  );
}

export default UploadResource;