import React from 'react'

function Footer() {
  return (
   <footer className="bg-black text-gray-400 py-12">
  <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-4 sm:px-6 lg:px-8">
    
    {/* Branding */}
    <div>
      <h3 className="text-white text-xl font-semibold mb-4">SoundSphere</h3>
      <p className="text-sm">
        Elevate your music journey with expert-led courses and immersive learning experiences.
      </p>
    </div>

    {/* Navigation */}
    <div>
      <h4 className="text-white text-lg font-semibold mb-4">Explore</h4>
      <ul className="space-y-2 text-sm">
        <li><a href="#" className="hover:text-white transition">Courses</a></li>
        <li><a href="#" className="hover:text-white transition">Instructors</a></li>
        <li><a href="#" className="hover:text-white transition">Testimonials</a></li>
        <li><a href="#" className="hover:text-white transition">Pricing</a></li>
      </ul>
    </div>

    {/* Contact */}
    <div>
      <h4 className="text-white text-lg font-semibold mb-4">Contact</h4>
      <p className="text-sm">Email: support@soundsphere.io</p>
      <p className="text-sm mt-2">Phone: +91 98765 43210</p>
      <p className="text-sm mt-2">Location: Mumbai, India</p>
    </div>

    {/* Social Links */}
    <div>
      <h4 className="text-white text-lg font-semibold mb-4">Follow Us</h4>
      <div className="flex space-x-4">
        <a href="#" className="hover:text-white transition">Instagram</a>
        <a href="#" className="hover:text-white transition">YouTube</a>
        <a href="#" className="hover:text-white transition">Twitter</a>
      </div>
    </div>

  </div>

  {/* Bottom Bar */}
  <div className="mt-12 text-center text-sm text-gray-500">
    © {new Date().getFullYear()} SoundSphere. All rights reserved.
  </div>
</footer>

  )
}

export default Footer