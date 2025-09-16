import React, { useState } from 'react'
import axios from "axios";
import ReactMarkdown from "react-markdown";
import "./Container.css"

const Container = () => {

  const [formData, setFormData] = useState({
    breakfast: "",
    lunch: "",
    dinner: "",
    snack1: "",
    snack2: "",
    age: "",
    height: "",
    weight: "",
    gender: "",
  });

  const [responseData, setResponseData] = useState(""); // AI agent response
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResponseData("");

    try {
      console.log(formData)
      const res = await axios.post("http://localhost:3000/api/diet", formData);
      setResponseData(res.data.answer); // backend should return { answer: "AI output" }
    } catch (err) {
      console.error("Error submitting form:", err);
      setResponseData("Something went wrong! Try again.");
    }

    setLoading(false);
  };


  return (
    <div className='w-full bg-gray-200 flex justify-around items-end'>
      <div className='h-[95%] max-w-[43%] min-w-[30%] bg-white rounded-lg border-gray-300 border-4 '>
        <form
          onSubmit={handleSubmit}
          className=" border border-white/20"
        >
          <h2 id='lekha' className="text-2xl font-extrabold text-center mb-4 text-gray-800">
            🥗 Diet & Details Form
          </h2>

          {/* Meals */}
          <div id='Diet2'>
            <input
              type="text"
              name="breakfast"
              placeholder="🍳 Breakfast"
              value={formData.breakfast}
              onChange={handleChange}
            />
            <input
              type="text"
              name="lunch"
              placeholder="🍛 Lunch"
              value={formData.lunch}
              onChange={handleChange}
            />
            <input
              type="text"
              name="dinner"
              placeholder="🍲 Dinner"
              value={formData.dinner}
              onChange={handleChange}
            />
            <input
              type="text"
              name="snack1"
              placeholder="🥪 Snack 1"
              value={formData.snack1}
              onChange={handleChange}
            />
            <input
              type="text"
              name="snack2"
              placeholder="🍫 Snack 2"
              value={formData.snack2}
              onChange={handleChange}
            />
          </div>

          {/* User Info */}
          <div id='Diet' >
            <input
              type="number"
              name="age"
              placeholder="🎂 Age"
              value={formData.age}
              onChange={handleChange}
            />
            <input
              type="number"
              name="height"
              placeholder="📏 Height (cm)"
              value={formData.height}
              onChange={handleChange}
            />
            <input
              type="number"
              name="weight"
              placeholder="⚖️ Weight (kg)"
              value={formData.weight}
              onChange={handleChange}
            />
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
            >
              <option value="">🚻 Select Gender</option>
              <option value="male">👨 Male</option>
              <option value="female">👩 Female</option>
              <option value="other">🌈 Other</option>
            </select>
          </div>

          {/* Submit Button */}
          <button
          id='submit'
            type="submit"
            className="w-[90%] h-[60px] bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold p-3 rounded-xl shadow-md hover:scale-105 transform transition-all duration-300"
          >
            {loading ? "Submitting..." : "🚀 Submit"}
          </button>
        </form>


      </div>
      <div id="containerA" className='h-[95%] bg-white w-[55%] rounded-lg p-10 border-gray-300 border-4'>
        <div className="w-full  mt-6 p-4 ">
          <h3 className="font-bold mb-2 heading">MedHelp</h3>
          {/* {!loading || responseData? <h1 id='text'>I am here to Help you</h1>
          : */}
          <ReactMarkdown id="answer">{loading ? "Waiting for AI..." : responseData}</ReactMarkdown>
          
        </div>
      </div>
    </div>
  )
}

export default Container
