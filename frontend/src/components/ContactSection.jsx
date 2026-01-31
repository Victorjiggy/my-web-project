import React, { useState, useRef } from "react";
import { ArrowRight} from "lucide-react";
import emailjs from "@emailjs/browser";
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from "react-icons/fa";

const ContactSection = () => {
  const formRef = useRef();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");
    setError("");

    emailjs
      .sendForm(
        "service_x7k9m2a",        // YOUR SERVICE ID
        "template_3h4bx2f",       // YOUR TEMPLATE ID
        formRef.current,
        "0fzcmgP8dLidKhJlw"       // YOUR PUBLIC KEY
      )
      .then(() => {
        setSuccess("Message sent successfully!");
        setLoading(false);
        formRef.current.reset();
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to send message. Please try again.");
        setLoading(false);
      });
  };

  
  return (
    <section className="py-12 bg-white px-4">
      <div className="container mx-auto grid md:grid-cols-2 gap-10">

        {/* Left Info */}
        <div>
          <h2 className="text-2xl sm:text-4xl  mb-4 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500
              bg-clip-text text-transparent">
            We'd Love to Hear From You
          </h2>

          <p className="text-gray-600 text-base sm:text-lg mb-6">
            Have questions about our products or need assistance with your order?
            Our team is here to help.
          </p>

          <div className="space-y-4 text-gray-700">
            <div className="flex items-center gap-3">
              <FaMapMarkerAlt className="text-blue-300 text-lg" />
              <span>Shop 23B, NeigbourHood Center, Wuse 2, Abuja</span>
            </div>

            <div className="flex items-center gap-3">
              <FaPhone className="text-blue-300 text-lg" />
              <span>09019510296 ,</span>
              <span>08164821443</span>
            </div>

            <div className="flex items-center gap-3">
              <FaEnvelope className="text-blue-300 text-lg" />
              <span>luxwatchofficial@gmail.com</span>
            </div>

            <div className="flex items-center gap-3">
              <FaClock className="text-blue-300 text-lg" />
              <span>Monday - Saturday: 8am - 7pm</span>
            </div>
          </div>
        </div>



<form ref={formRef} onSubmit={sendEmail} className="space-y-4 bg-gray-50 p-6 rounded-lg shadow-md" id="form">
      {success && <p className="text-green-600">{success}</p>}
      {error && <p className="text-red-600">{error}</p>}

      <div>
         <label className="block text-sm bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500
              bg-clip-text text-transparent mb-1">Name</label>
      <input
        type="text"
        name="from_name"
        placeholder="Your Name"
        required
        className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-400 outline-none"
      />
      </div>

      <div>
         <label className="block text-sm bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500
              bg-clip-text text-transparent mb-1">Email</label>
      <input
        type="email"
        name="reply_to"
        placeholder="Your Email"
        required
        className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-400 outline-none"
      />
      </div>


       <div>
         <label className="block text-sm bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500
              bg-clip-text text-transparent mb-1">Subject</label>
      <input
        type="text"
        name="subject"
        placeholder="Subject"
        required
        className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-400 outline-none"
      />
      </div>


      <div>
         <label className="block text-sm bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500
              bg-clip-text text-transparent mb-1">Message</label>
      <textarea
        name="message"
        placeholder="Your Message"
        required
        className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-400 outline-none"
      />
      </div>


      <button
        type="submit"
        disabled={loading}
        className="px-6 py-3 bg-blue-600 text-white rounded flex items-center gap-2 hover:bg-blue-700 transition disabled:opacity-50 group"
      >
        {loading ? "Sending..." : "Send Message"}
        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </button>
    </form>


      </div>
    </section>
  );
};

export default ContactSection;
