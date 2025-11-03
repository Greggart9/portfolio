import React from 'react'
import Image from 'next/image'
import Social from '../components/social';

const page = () => {
  return (
    <div className='h-screen w-full flex flex-col lg:grid lg:grid-cols-[50%_50%]'>

      {/* LEFT COLUMN */}
      <div className="bg-[#0a0f1c] h-screen w-full space-y-6 p-12">

        <div>
          {/* Header */}
          <div>
            <h2 className="text-2xl font-extrabold text-white">Contact</h2>
            <p className="mt-2 text-gray-400 text-sm font-medium">
              Our team will be on-hand to return calls during business hours Monday to Friday.
            </p>
          </div>

          {/* Form */}
          <form className="space-y-5 pt-12">
            {/* Name */}
            <div>
              <label className="block text-sm mb-2 text-white">Name</label>
              <input
                type="text"
                placeholder="Greggart9"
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
                placeholder="greggart9@gmail.com"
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
                className="w-full rounded-lg bg-[#101426] border border-transparent
                focus:border-blue-500 focus:ring-2 focus:ring-blue-500 px-4 py-3
                  text-white placeholder-gray-400 outline-none transition"
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 transition-colors
              px-4 py-3 rounded-lg font-semibold text-white"
            >
              Submit
            </button>
          </form>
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