"use client";


import React from 'react'
import Image from 'next/image'
import Social from '../components/social';
import { useState } from 'react';

const page = () => {

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error || "Failed to send message.");
      }

      setSent(true);
      setForm({ name: "", email: "", message: "" });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Something went wrong.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className='h-screen w-full flex flex-col lg:grid lg:grid-cols-[50%_50%]'>

      {/* LEFT COLUMN */}
      <div className="bg-[#0a0f1c] h-screen w-full space-y-6 p-12">

        <div>
          {/* Header */}
          <div>
            <h2 className="text-2xl font-extrabold text-white">Contact</h2>
            <p className="mt-2 text-gray-400 text-sm font-medium">
              I’ll be available to respond during business hours, Monday to Saturday.
            </p>
          </div>

          {/* Form */}
          <form className="space-y-5 pt-12" onSubmit={handleSubmit}>
            {/* Name */}
            <div>
              <label className="block text-sm mb-2 text-white">Name</label>
              <input
                type="text"
                required
                placeholder="Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-lg bg-[#101426] border border-transparent
                focus:border-blue-500 focus:ring-2 focus:ring-blue-500 px-4 py-3
                  text-white placeholder-gray-400 outline-none transition"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm mb-2 text-white">Email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="greg@gmail.com"
                className="w-full rounded-lg bg-[#101426] border border-transparent
                focus:border-blue-500 focus:ring-2 focus:ring-blue-500 px-4 py-3
                  text-white placeholder-gray-400 outline-none transition"
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm mb-2 text-white">Message</label>
              <textarea
                rows={4}
                placeholder="Your message..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
                className="w-full rounded-lg bg-[#101426] border border-transparent
                focus:border-blue-500 focus:ring-2 focus:ring-blue-500 px-4 py-3
                  text-white placeholder-gray-400 outline-none transition"
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 transition-colors
              px-4 py-3 rounded-lg font-semibold text-white"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>

          {sent && <p className="text-green-400 mt-4">Message sent successfully ✅</p>}
          {error && <p className="text-red-400 mt-2">{error}</p>}
        </div>

        <div className='mt-15 flex justify-center'>
           <Social />
        </div>

        </div>

      {/* RIGHT COLUMN */}
        <div className="w-full min-h-screen">
            <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126927.19605233026!2d6.632023278750763!3d6.200911113466579!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x104392b2b061bd39%3A0x749611dbcabe9489!2sAsaba%2C%20Delta!5e0!3m2!1sen!2sng!4v1761047717428!5m2!1sen!2sng"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            ></iframe>
        </div>
    </div>
  )
}

export default page