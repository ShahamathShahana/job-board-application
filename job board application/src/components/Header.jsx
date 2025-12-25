import React, { useState, useEffect } from 'react';

function Header() {
  const [showModal, setShowModal] = useState(false);
  const [values, setValues] = useState({
    title: '',
    company: '',
    location: '',
    salary: '',
    description: '',
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  useEffect(() => {
    if (showModal) {
      const onKey = (e) => {
        if (e.key === 'Escape') setShowModal(false);
      };
      window.addEventListener('keydown', onKey);
      return () => window.removeEventListener('keydown', onKey);
    }
  }, [showModal]);

  const validate = (vals) => {
    const errs = {};
    if (!vals.title.trim()) errs.title = 'Job title is required.';
    if (!vals.company.trim()) errs.company = 'Company name is required.';
    if (!vals.location.trim()) errs.location = 'Location is required.';
    if (!vals.salary.trim()) errs.salary = 'Salary is required.';
    else if (!/^\d+(?:\.\d{1,2})?$/.test(vals.salary.trim())) errs.salary = 'Salary must be a number.';
    if (!vals.description.trim()) errs.description = 'Job description is required.';
    return errs;
  };

  useEffect(() => {
    setErrors(validate(values));
  }, [values]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const submitData = (e) => {
    e && e.preventDefault();
    const validation = validate(values);
    setErrors(validation);
    setTouched({ title: true, company: true, location: true, salary: true, description: true });
    if (Object.keys(validation).length === 0) {
      // TODO: replace with API call
      alert('Job description posted successfully.');
      setValues({ title: '', company: '', location: '', salary: '', description: '' });
      setShowModal(false);
    }
  };

  const isValid = Object.keys(errors).length === 0;

  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-10 items-center">
          <div className="flex items-center gap-4">

   <div className="flex items-center gap-2 text-blue-500 font-bold text-xl">
          <span className="bg-blue-500 text-white w-9 h-9 flex items-center justify-center rounded-full">
            J
          </span>
          JobBoard
        </div>

            <nav className="hidden sm:flex items-center gap-6 text-gray-700">
              <a href="/" className="hover:text-blue-600 transition">Home</a>
              <a href="/browsejobs" className="hover:text-blue-600 transition">Browse Jobs</a>
              <a href="/contact" className="hover:text-blue-600 transition">Contact</a>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowModal(true)}
              className="btn primary inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 transition "
            >
              Post a Job
            </button>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black opacity-50" onClick={() => setShowModal(false)} />

          <div
            role="dialog"
            aria-modal="true"
            className="relative bg-white rounded-lg shadow-lg max-w-lg w-full mx-4 z-10"
          >
            <div className="flex items-center justify-between border-b px-6 py-4">
              <h3 className="text-lg font-medium">Post a Job</h3>
              <button
                aria-label="Close"
                onClick={() => setShowModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>

            <form onSubmit={submitData} className="flex flex-col">
              <div className="px-6 py-4 max-h-[60vh] overflow-y-auto space-y-2">
                <div className="space-y-1">
                  <label className="block text-sm font-medium text-gray-700">Job Title</label>
                  <input
                    name="title"
                    value={values.title}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    type="text"
                    placeholder="Enter job title"
                    className={`block w-full rounded-md border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${touched.title && errors.title ? 'border-red-500' : 'border-gray-300'}`}
                  />
                  {touched.title && errors.title && <p className="text-xs text-red-600">{errors.title}</p>}
                </div>

                <div className="space-y-1">
                  <label className="block text-sm font-medium text-gray-700">Company Name</label>
                  <input
                    name="company"
                    value={values.company}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    type="text"
                    placeholder="Enter company name"
                    className={`block w-full rounded-md border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${touched.company && errors.company ? 'border-red-500' : 'border-gray-300'}`}
                  />
                  {touched.company && errors.company && <p className="text-xs text-red-600">{errors.company}</p>}
                </div>

                <div className="space-y-1">
                  <label className="block text-sm font-medium text-gray-700">Location</label>
                  <input
                    name="location"
                    value={values.location}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    type="text"
                    placeholder="Enter location"
                    className={`block w-full rounded-md border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${touched.location && errors.location ? 'border-red-500' : 'border-gray-300'}`}
                  />
                  {touched.location && errors.location && <p className="text-xs text-red-600">{errors.location}</p>}
                </div>

                <div className="space-y-1">
                  <label className="block text-sm font-medium text-gray-700">Salary</label>
                  <input
                    name="salary"
                    value={values.salary}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    type="text"
                    placeholder="Enter salary (numbers only)"
                    className={`block w-full rounded-md border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${touched.salary && errors.salary ? 'border-red-500' : 'border-gray-300'}`}
                  />
                  {touched.salary && errors.salary && <p className="text-xs text-red-600">{errors.salary}</p>}
                </div>

                <div className="space-y-1">
                  <label className="block text-sm font-medium text-gray-700">Job Description</label>
                  <textarea
                    name="description"
                    value={values.description}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    rows={4}
                    placeholder="Enter job description"
                    className={`block w-full rounded-md border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${touched.description && errors.description ? 'border-red-500' : 'border-gray-300'}`}
                  />
                  {touched.description && errors.description && <p className="text-xs text-red-600">{errors.description}</p>}
                </div>
              </div>

              <div className="border-t px-6 py-3 flex justify-end gap-3 bg-white sticky bottom-0">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-md bg-gray-100 hover:bg-gray-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!isValid}
                  className={`px-4 py-2 rounded-md text-white ${isValid ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-300 cursor-not-allowed'}`}
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;






