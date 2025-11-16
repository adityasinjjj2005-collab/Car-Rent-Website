import React, { useRef } from "react";
import { Mail, Phone, MapPin, SendHorizonal } from "lucide-react";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_lzethat",     // Change
        "template_0bnk0ul",    // Change
        form.current,
        "rmLxRaHteqZaIZ5H-"      // Change
      )
      .then(
        () => {
          alert("Message sent successfully!");
          form.current.reset();
        },
        (error) => {
          alert("Failed to send message. Try again!");
        }
      );
  };

  return (
    <section className="py-12 px-5 bg-gray-100">
      <div className="max-w-md mx-auto space-y-6">

        {/* Heading */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-gray-900">Contact Us</h1>
          <p className="text-gray-600 text-sm">
            We respond within 5–10 minutes.  
            Get quick assistance for booking a car.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid gap-4">
          <div className="flex items-center p-4 bg-white rounded-xl shadow">
            <Phone className="text-blue-600" />
            <div className="ml-3">
              <p className="text-gray-900 font-semibold text-lg">Call Us</p>
              <p className="text-gray-600 text-sm">+91 98765 43210</p>
            </div>
          </div>

          <div className="flex items-center p-4 bg-white rounded-xl shadow">
            <Mail className="text-blue-600" />
            <div className="ml-3">
              <p className="text-gray-900 font-semibold text-lg">Email</p>
              <p className="text-gray-600 text-sm">support@apexdrive.com</p>
            </div>
          </div>

          <div className="flex items-center p-4 bg-white rounded-xl shadow">
            <MapPin className="text-blue-600" />
            <div className="ml-3">
              <p className="text-gray-900 font-semibold text-lg">Location</p>
              <p className="text-gray-600 text-sm">Mumbai, Maharashtra, India</p>
            </div>
          </div>
        </div>

        {/* Form */}
        <form
          ref={form}
          onSubmit={sendEmail}
          className="bg-white p-6 rounded-xl shadow space-y-4"
        >
          <div>
            <label className="text-gray-700 text-sm font-medium">Name</label>
            <input
              type="text"
              name="from_name"
              required
              className="w-full mt-1 p-3 border rounded-md focus:ring"
              placeholder="Your Name"
            />
          </div>

          <div>
            <label className="text-gray-700 text-sm font-medium">Email</label>
            <input
              type="email"
              name="from_email"
              required
              className="w-full mt-1 p-3 border rounded-md focus:ring"
              placeholder="Your Email"
            />
          </div>

          <div>
            <label className="text-gray-700 text-sm font-medium">Message</label>
            <textarea
              name="message"
              rows="3"
              required
              className="w-full mt-1 p-3 border rounded-md focus:ring"
              placeholder="Write your message..."
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-blue-600 text-white rounded-lg flex items-center justify-center gap-2 font-semibold hover:bg-blue-700 transition"
          >
            Send Message <SendHorizonal className="h-4 w-4" />
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
