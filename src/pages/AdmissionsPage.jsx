
import { useState } from "react";
import { useLocation } from "react-router-dom";

import { createData } from "../api/api";

import {
  Send,
  CheckCircle,
  GraduationCap,
  ClipboardCheck
} from "lucide-react";

const schoolLevels = [
  "Playgroup",
  "PP1",
  "PP2",
  "Grade 1",
  "Grade 2",
  "Grade 3",
  "Grade 4",
  "Grade 5",
  "Grade 6"
];

function AdmissionsPage() {
  const location = useLocation();

  // Receive the selected programme from the programme card.
  const selectedGrade = location.state?.grade || "";

  const selectedProgrammeName =
    location.state?.programmeName || "";

  const initialFormData = {
    learnerName: "",
    dateOfBirth: "",
    gender: "",
    grade: selectedGrade,
    parentName: "",
    email: "",
    phone: "",
    message: ""
  };

  const [formData, setFormData] = useState(initialFormData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [applicationReference, setApplicationReference] =
    useState("");

  // Update form fields.
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value
    }));

    setSuccess(false);
    setError("");
  };

  // Submit application to JSON Server.
  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setError("");
    setSuccess(false);
    setApplicationReference("");

    try {
      const application = await createData("applications", {
        ...formData,
        status: "Pending",
        submittedAt: new Date().toISOString()
      });

      setApplicationReference(application.id);
      setSuccess(true);

      // Clear learner and parent details, but retain the chosen class.
      setFormData({
        ...initialFormData,
        grade: selectedGrade || formData.grade
      });

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    } catch (err) {
      console.error("Application submission error:", err);

      setError(
        "We could not submit your application. Please check that the school application service is running and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <main className="admissions-page">

      {/* PAGE HERO */}
      <section className="admissions-hero">
        <span className="eyebrow">
          JOIN OUR SCHOOL COMMUNITY
        </span>

        <h1>Apply for Admission</h1>

        <p>
          Give your child the opportunity to learn, grow
          and succeed at FrontRunners Academy. Complete
          the application form below to get started.
        </p>
      </section>

      {/* APPLICATION FORM */}
      <section className="admissions-form-section">

        <div className="admissions-form-heading">
          <span className="eyebrow">
            TAKE THE FIRST STEP
          </span>

          <h2>Student Application Form</h2>

          <p>
            Please provide accurate information.
            Fields marked with * are required.
          </p>
        </div>

        {/* SELECTED PROGRAMME */}
        {formData.grade && (
          <div className="selected-programme-notice">
            <GraduationCap size={27} />

            <div>
              <strong>
                {selectedProgrammeName
                  ? `Applying for ${selectedProgrammeName}`
                  : `Selected Class: ${formData.grade}`}
              </strong>

              <p>
                Your chosen class has been selected automatically.
                You can change it in the application form below.
              </p>
            </div>
          </div>
        )}

        {/* SUCCESS MESSAGE */}
        {success && (
          <div className="form-success" role="status">
            <CheckCircle size={28} />

            <div>
              <strong>
                Application submitted successfully!
              </strong>

              <p>
                Thank you for choosing FrontRunners Academy.
                Your application has been received and is
                pending review.
              </p>

              {applicationReference && (
                <p className="application-reference">
                  Application Reference: #{applicationReference}
                </p>
              )}
            </div>
          </div>
        )}

        {/* ERROR MESSAGE */}
        {error && (
          <div className="form-error" role="alert">
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="admissions-form"
        >

          {/* LEARNER DETAILS */}
          <h3>
            <GraduationCap size={21} />
            Learner Information
          </h3>

          <div className="form-grid">

            <div className="form-group">
              <label htmlFor="learnerName">
                Learner's Full Name *
              </label>

              <input
                type="text"
                id="learnerName"
                name="learnerName"
                value={formData.learnerName}
                onChange={handleChange}
                placeholder="Enter learner's full name"
                minLength={2}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="dateOfBirth">
                Date of Birth *
              </label>

              <input
                type="date"
                id="dateOfBirth"
                name="dateOfBirth"
                value={formData.dateOfBirth}
                onChange={handleChange}
                max={today}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="gender">
                Gender *
              </label>

              <select
                id="gender"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Prefer not to say">
                  Prefer not to say
                </option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="grade">
                Applying for Class *
              </label>

              <select
                id="grade"
                name="grade"
                value={formData.grade}
                onChange={handleChange}
                required
              >
                <option value="">Select a class</option>

                {schoolLevels.map((level) => (
                  <option value={level} key={level}>
                    {level}
                  </option>
                ))}
              </select>
            </div>

          </div>

          {/* PARENT DETAILS */}
          <h3>
            <ClipboardCheck size={21} />
            Parent or Guardian Information
          </h3>

          <div className="form-grid">

            <div className="form-group">
              <label htmlFor="parentName">
                Parent/Guardian Full Name *
              </label>

              <input
                type="text"
                id="parentName"
                name="parentName"
                value={formData.parentName}
                onChange={handleChange}
                placeholder="Enter parent or guardian name"
                minLength={2}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">
                Email Address *
              </label>

              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="example@email.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">
                Phone Number *
              </label>

              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="e.g. 0712345678"
                pattern="[0-9+ ]{9,15}"
                title="Enter a valid phone number"
                required
              />
            </div>

          </div>

          {/* ADDITIONAL DETAILS */}
          <h3>Additional Information</h3>

          <div className="form-group">
            <label htmlFor="message">
              Additional Information
            </label>

            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us anything else the school should know..."
              rows="5"
            />
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            className="btn btn-primary admissions-submit"
            disabled={loading}
          >
            {loading
              ? "Submitting Application..."
              : "Submit Application"}

            <Send size={18} />
          </button>

          <p className="form-note">
            Your application will be submitted securely to
            the school application system for review.
          </p>

        </form>
      </section>

    </main>
  );
}

export default AdmissionsPage;
