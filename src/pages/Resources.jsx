import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/Resources.css";

function Resources() {

  const navigate = useNavigate();

  const [resources, setResources] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSubject, setSelectedSubject] =
    useState("All");

  useEffect(() => {

    const fetchResources = async () => {

      try {

        const response = await axios.get(
          "http://localhost:5000/api/resources"
        );

        setResources(response.data);

      } catch (error) {

        console.log(error);

      }
    };

    fetchResources();

  }, []);

  const filteredResources = resources.filter(
    (resource) => {

      const matchesSearch =
        resource.title
          .toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          );

      const matchesSubject =
        selectedSubject === "All" ||
        resource.subject === selectedSubject;

      return (
        matchesSearch &&
        matchesSubject
      );
    }
  );

  return (
    <div className="resources-page">

      <div className="resources-header">

        <h1>Resources</h1>

        <button
          onClick={() =>
            navigate("/upload-resource")
          }
        >
          Upload Resource
        </button>

      </div>

      <div className="resource-filters">

        <input
          type="text"
          placeholder="Search resources..."
          value={searchTerm}
          onChange={(e) =>
            setSearchTerm(e.target.value)
          }
          className="search-bar"
        />

        <select
          value={selectedSubject}
          onChange={(e) =>
            setSelectedSubject(
              e.target.value
            )
          }
          className="subject-filter"
        >
          <option value="All">
            All Subjects
          </option>

          <option value="DBMS">
            DBMS
          </option>

          <option value="Operating Systems">
            Operating Systems
          </option>

          <option value="Computer Networks">
            Computer Networks
          </option>

          <option value="Cyber Security">
            Cyber Security
          </option>

          <option value="AI & ML">
            AI & ML
          </option>

          <option value="Web Development">
            Web Development
          </option> 
          <option value="Data Science">
            Data Science
          </option>
          <option value="Cloud Computing">
            Cloud Computing
          </option>
          <option value="Software Engineering">
            Software Engineering
          </option> 
          <option value="Mobile Development">
            Mobile Development
          </option>
          <option value="Other">
            Other
          </option>

        </select>

      </div>

      <div className="resources-grid">

        {filteredResources.map(
          (resource) => (

            <div
              className="resource-card"
              key={resource.id}
            >

              <h2>
                📄 {resource.title}
              </h2>

              <p>
                <strong>
                  Subject:
                </strong>{" "}
                {resource.subject}
              </p>

              <p>
                {resource.description}
              </p>

              <button
                className="read-btn"
              >
                Read Resource
              </button>

            </div>

          )
        )}

      </div>

    </div>
  );
}

export default Resources;