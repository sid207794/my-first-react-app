import { useState } from "react";
import "../styles/App.css";

function General() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [school, setSchool] = useState("");
  const [degree, setDegree] = useState("");
  const [studySubject, setStudySubject] = useState("");
  const [eduStart, setEduStart] = useState("");
  const [eduEnd, setEduEnd] = useState("");
  const [workPosition, setWorkPosition] = useState("");
  const [company, setCompany] = useState("");
  const [workStart, setWorkStart] = useState("");
  const [workEnd, setWorkEnd] = useState("");

  const [finalName, setFinalName] = useState("");
  const [finalEmail, setFinalEmail] = useState("");
  const [finalPhone, setFinalPhone] = useState("");
  const [finalSchool, setFinalSchool] = useState("");
  const [finalDegree, setFinalDegree] = useState("");
  const [finalStudySubject, setFinalStudySubject] = useState("");
  const [finalEduStart, setFinalEduStart] = useState("");
  const [finalEduEnd, setFinalEduEnd] = useState("");
  const [finalWorkPosition, setFinalWorkPosition] = useState("");
  const [finalCompany, setFinalCompany] = useState("");
  const [finalWorkStart, setFinalWorkStart] = useState("");
  const [finalWorkEnd, setFinalWorkEnd] = useState("");

  return (
    <>
      <header>
        <h1>RESUME BUILDER</h1>
      </header>
      <div className="parent-container">
        <div className="resume-container">
          <div className="general">
            <h2>General Information</h2>
            <div className="name-container">
              <input
                type="text"
                value={name}
                placeholder="Name"
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="email-container">
              <input
                type="email"
                value={email}
                placeholder="Email"
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="phone-container">
              <input
                type="tel"
                value={phone}
                placeholder="Phone"
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <div className="submit-button">
              <button
                onClick={() => (
                  setFinalName(name),
                  setFinalEmail(email),
                  setFinalPhone(phone),
                  setName(""),
                  setEmail(""),
                  setPhone("")
                )}
              >
                Submit
              </button>
            </div>
          </div>

          <div className="education">
            <h2>Education Details</h2>
            <div className="schoolName-container">
              <input
                type="text"
                value={school}
                placeholder="School Name"
                onChange={(e) => setSchool(e.target.value)}
              />
            </div>
            <div className="degree-container">
              <input
                type="text"
                value={degree}
                placeholder="Degree"
                onChange={(e) => setDegree(e.target.value)}
              />
            </div>
            <div className="studySubject-container">
              <input
                type="text"
                value={studySubject}
                placeholder="Field of Study"
                onChange={(e) => setStudySubject(e.target.value)}
              />
            </div>
            <div className="eduStart-container">
              <input
                type="text"
                value={eduStart}
                placeholder="Start Date"
                onChange={(e) => setEduStart(e.target.value)}
              />
            </div>
            <div className="eduEnd-container">
              <input
                type="text"
                value={eduEnd}
                placeholder="End Date"
                onChange={(e) => setEduEnd(e.target.value)}
              />
            </div>

            <div className="submit-button">
              <button
                onClick={() => (
                  setFinalSchool(school),
                  setFinalDegree(degree),
                  setFinalStudySubject(studySubject),
                  setFinalEduStart(eduStart),
                  setFinalEduEnd(eduEnd),
                  setSchool(""),
                  setDegree(""),
                  setStudySubject(""),
                  setEduStart(""),
                  setEduEnd("")
                )}
              >
                Submit
              </button>
            </div>
          </div>

          <div className="workExperience">
            <h2>Work Experience</h2>
            <div className="workPosition-container">
              <input
                type="text"
                value={workPosition}
                placeholder="Position"
                onChange={(e) => setWorkPosition(e.target.value)}
              />
            </div>
            <div className="company-container">
              <input
                type="text"
                value={company}
                placeholder="Company"
                onChange={(e) => setCompany(e.target.value)}
              />
            </div>
            <div className="workStart-container">
              <input
                type="text"
                value={workStart}
                placeholder="Start Date"
                onChange={(e) => setWorkStart(e.target.value)}
              />
            </div>
            <div className="workEnd-container">
              <input
                type="text"
                value={workEnd}
                placeholder="End Date"
                onChange={(e) => setWorkEnd(e.target.value)}
              />
            </div>

            <div className="submit-button">
              <button
                onClick={() => (
                  setFinalCompany(company),
                  setFinalWorkPosition(workPosition),
                  setFinalWorkStart(workStart),
                  setFinalWorkEnd(workEnd),
                  setCompany(""),
                  setWorkPosition(""),
                  setWorkStart(""),
                  setWorkEnd("")
                )}
              >
                Submit
              </button>
            </div>
          </div>
        </div>

        <div className="preview">
          <h2>Resume Preview</h2>
          <div className="preview-section">
            <h3>General Information</h3>
            <p>Name: {finalName}</p>
            <p>Email: {finalEmail}</p>
            <p>Phone: {finalPhone}</p>
          </div>

          <div className="preview-section">
            <h3>Education Details</h3>
            <p>School Name: {finalSchool}</p>
            <p>Degree: {finalDegree}</p>
            <p>Field of Study: {finalStudySubject}</p>
            <p>Start Date: {finalEduStart}</p>
            <p>End Date: {finalEduEnd}</p>
          </div>

          <div className="preview-section">
            <h3>Work Experience</h3>
            <p>Position: {finalWorkPosition}</p>
            <p>Company: {finalCompany}</p>
            <p>Start Date: {finalWorkStart}</p>
            <p>End Date: {finalWorkEnd}</p>
          </div>

          <div className="edit-section">
            <button
              onClick={() => {
                setName(finalName);
                setEmail(finalEmail);
                setPhone(finalPhone);
                setSchool(finalSchool);
                setDegree(finalDegree);
                setStudySubject(finalStudySubject);
                setEduStart(finalEduStart);
                setEduEnd(finalEduEnd);
                setCompany(finalCompany);
                setWorkPosition(finalWorkPosition);
                setWorkStart(finalWorkStart);
                setWorkEnd(finalWorkEnd);
              }}
            >
              Edit
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default General;
