import { useParams } from "react-router-dom";
import { useState } from "react";

import jobs from "../Data/jobs.json";

const JobDetailsPage = () => {
  const { id } = useParams();
  const job = jobs.find(j => j.id.toString() === id);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    position: job?.title || "",
    experience: "",
    resume: null,
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "resume") {
      setForm(prev => ({ ...prev, resume: files[0] }));
    } else {
      setForm(prev => ({ ...prev, [name]: value }));
    }
  };

  const validate = () => {
    const errs = {};
    if (!form.fullName.trim()) errs.fullName = "Full name is required.";
    if (!form.email) errs.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Enter a valid email.";
    if (!form.phone) errs.phone = "Phone number is required.";
    else if (!/^\+?[0-9\-\s()]{7,}$/.test(form.phone)) errs.phone = "Enter a valid phone number.";
    if (!form.position) errs.position = "Position is required.";
    if (!form.experience) errs.experience = "Please select your experience.";
    if (!form.resume) errs.resume = "Please upload your resume.";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      // form is valid
      alert('Your application has been submitted!');
      // close the modal by clicking the modal close button (works if bootstrap JS is loaded)
      const closeBtn = document.querySelector('#exampleModal .btn-close');
      if (closeBtn) closeBtn.click();
      // reset form
      setForm({ fullName: "", email: "", phone: "", position: job?.title || "", experience: "", resume: null });
      setErrors({});
    }
  };


  return (
    <div>
      <h2>{job.title}</h2>
      <p style={{fontWeight:"bold"}}>{job.company}</p>
      <p>{job.description}</p>
      {/* Other details */}
         {/* <button className="btn" onClick={handleClick}>Apply Now</button> */}


<button type="button" className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#exampleModal">
  Apply Now
</button>

<div className="modal fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
  <div className="modal-dialog">
    <div className="modal-content">
      <div className="modal-header">
        <h5 className="modal-title" id="exampleModalLabel">Review your location details from your profile</h5>
        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <div className="modal-body">

          <form onSubmit={handleSubmit} noValidate>
    <label>Full Name</label>
    <input name="fullName" className={errors.fullName ? 'is-invalid' : ''} value={form.fullName} onChange={handleChange} type="text" placeholder="Enter your full name" />
    {errors.fullName && <div className="invalid-feedback" style={{display:'block'}}>{errors.fullName}</div>}

    <label>Email</label>
    <input name="email" className={errors.email ? 'is-invalid' : ''} value={form.email} onChange={handleChange} type="email" placeholder="Enter your email" />
    {errors.email && <div className="invalid-feedback" style={{display:'block'}}>{errors.email}</div>}

    <label>Phone Number</label>
    <input name="phone" className={errors.phone ? 'is-invalid' : ''} value={form.phone} onChange={handleChange} type="tel" placeholder="Enter your phone number" />
    {errors.phone && <div className="invalid-feedback" style={{display:'block'}}>{errors.phone}</div>}

    <label>Position Applied For</label>
    <input name="position" className={errors.position ? 'is-invalid' : ''} value={form.position} onChange={handleChange} type="text" placeholder="Job title" />
    {errors.position && <div className="invalid-feedback" style={{display:'block'}}>{errors.position}</div>}

    <label>Experience</label>
    <select name="experience" className={errors.experience ? 'is-invalid' : ''} value={form.experience} onChange={handleChange}>
      <option value="">Select experience</option>
      <option>Fresher</option>
      <option>1–2 Years</option>
      <option>3–5 Years</option>
      <option>5+ Years</option>
    </select>
    {errors.experience && <div className="invalid-feedback" style={{display:'block'}}>{errors.experience}</div>}

    <label>Upload Resume</label>
    <input name="resume" className={errors.resume ? 'is-invalid' : ''} onChange={handleChange} type="file" />
    {errors.resume && <div className="invalid-feedback" style={{display:'block'}}>{errors.resume}</div>}

    <div style={{marginTop: '1rem'}}>
      <button type="submit" className="btn btn-primary">Submit Your Application</button>
    </div>

  </form>
        
      </div>
     
    </div>
  </div>
</div>
    </div>
  );
};

export default JobDetailsPage;