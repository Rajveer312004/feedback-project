import axios from "axios";
import { useState } from "react";

function FeedbackForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "",
    feedback: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await axios.post(
      "https://feedback-project-api.onrender.com/api/feedback",
      formData
    );

    alert(response.data.message);

    setFormData({
      name: "",
      email: "",
      course: "",
      feedback: "",
    });

  } catch (error) {
    console.log(error);
    alert("Something went wrong");
  }
};
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden grid md:grid-cols-2">
        
        {/* LEFT SIDE FORM */}
        <div className="p-10 md:p-14 flex flex-col justify-center">
          <h1 className="text-5xl font-extrabold text-gray-800 mb-3 tracking-tight">
            Hello!
          </h1>

          <p className="text-gray-500 mb-8 text-lg">
            Share your feedback with us
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full border-2 border-blue-200 px-5 py-4 rounded-full outline-none focus:border-blue-500 transition duration-300"
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full border-2 border-blue-200 px-5 py-4 rounded-full outline-none focus:border-blue-500 transition duration-300"
            />

            <input
              type="text"
              name="course"
              placeholder="Course Name"
              value={formData.course}
              onChange={handleChange}
              required
              className="w-full border-2 border-blue-200 px-5 py-4 rounded-full outline-none focus:border-blue-500 transition duration-300"
            />

            <textarea
              name="feedback"
              rows="5"
              placeholder="Write your feedback"
              value={formData.feedback}
              onChange={handleChange}
              required
              className="w-full border-2 border-blue-200 px-5 py-4 rounded-3xl outline-none focus:border-blue-500 resize-none transition duration-300"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-full text-lg font-bold tracking-wide shadow-lg transition duration-300"
            >
              SUBMIT
            </button>
          </form>
        </div>

        {/* RIGHT SIDE */}
        <div className="bg-gradient-to-b from-blue-500 to-blue-700 text-white flex flex-col justify-center items-center px-10 py-16">
          <h2 className="text-5xl font-extrabold mb-6 text-center">
            Welcome Back!
          </h2>

          <p className="text-center text-blue-100 leading-8 text-lg max-w-md">
            Your feedback helps us improve and create a better experience for students.
          </p>
        </div>
      </div>
    </div>
  );
}

export default FeedbackForm;