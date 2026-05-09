import React from "react";

import './styles.css';
export default function KondagattuTempleWebsite() {
  return (
    <div className="min-h-screen bg-[#f7f1e8] text-[#4b2e1e] font-serif">
      {/* Navbar */}
      <header className="fixed top-0 w-full bg-white shadow-md z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <h1 className="text-2xl font-bold text-[#8b4513]">
            Kondagattu Temple
          </h1>

          <nav className="hidden md:flex gap-6 font-medium">
            <a href="#home" className="hover:text-orange-700">Home</a>
            <a href="#about" className="hover:text-orange-700">About</a>
            <a href="#darshan" className="hover:text-orange-700">Darshan</a>
            <a href="#poojas" className="hover:text-orange-700">Poojas</a>
            <a href="#rooms" className="hover:text-orange-700">Rooms</a>
            <a href="#contact" className="hover:text-orange-700">Contact</a>
          </nav>

          <button className="bg-orange-700 text-white px-5 py-2 rounded-xl hover:bg-orange-800 transition">
            Book Now
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="h-screen hero-bg flex items-center justify-center text-center px-6"
      >
        <div className="bg-black/50 p-10 rounded-3xl text-white max-w-3xl">
          <h2 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Kondagattu Anjaneya Swamy Temple
          </h2>

          <p className="text-lg md:text-xl mb-8">
            Seek the blessings of Lord Hanuman at the sacred hilltop shrine.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-orange-700 px-6 py-3 rounded-xl hover:bg-orange-800">
              Book Darshan
            </button>

            <button className="border border-white px-6 py-3 rounded-xl hover:bg-white hover:text-black transition">
              Explore Temple
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <img
            src="https://hblimg.mmtcdn.com/content/hubble/img/ttd_images/mmt/activities/t_trp/m_Karimnagar_Kondagattu_anjaneya_swamy_temple_1_l_420_640.jpg?im=Resize=(1600,760)"
            className="rounded-3xl shadow-2xl"
            alt="Temple"
          />

          <div>
            <h3 className="text-4xl font-bold mb-6 text-orange-800">
              About Temple
            </h3>

            <p className="text-lg leading-8 text-gray-700">
              Kondagattu Anjaneya Swamy Temple is one of the famous spiritual
              destinations in Telangana. Devotees visit this sacred temple for
              blessings, peace, and spiritual fulfillment.
            </p>

            <div className="mt-8 space-y-4">
              <div className="bg-white p-4 rounded-2xl shadow">
                Hassle-free online darshan booking
              </div>

              <div className="bg-white p-4 rounded-2xl shadow">
                Instant confirmation through SMS and Email
              </div>

              <div className="bg-white p-4 rounded-2xl shadow">
                Easy accommodation and pooja reservation
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Darshan Booking */}
      <section id="darshan" className="py-20 bg-[#fffaf4] px-6">
        <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl p-10">
          <h3 className="text-4xl font-bold text-center text-orange-800 mb-10">
            Book Darshan
          </h3>

          <div className="grid md:grid-cols-2 gap-6">
            <input type="text" placeholder="Full Name" className="border p-4 rounded-xl" />
            <input type="number" placeholder="Mobile Number" className="border p-4 rounded-xl" />
            <label className="sr-only" htmlFor="darshan-date">Date</label>
            <input id="darshan-date" type="date" className="border p-4 rounded-xl" placeholder="Select Date" title="Select Date" />

            <select className="border p-4 rounded-xl" title="Select Time Slot">
              <option>Select Time Slot</option>
              <option>6AM - 7AM</option>
              <option>8AM - 9AM</option>
              <option>10AM - 11AM</option>
            </select>

            <input type="number" placeholder="No of Devotees" className="border p-4 rounded-xl md:col-span-2" />
          </div>

          <button className="mt-8 w-full bg-orange-700 text-white py-4 rounded-xl text-lg hover:bg-orange-800">
            Confirm Darshan Booking
          </button>
        </div>
      </section>

      {/* Poojas */}
      <section id="poojas" className="py-20 px-6 max-w-7xl mx-auto">
        <h3 className="text-4xl font-bold text-center text-orange-800 mb-12">
          Pooja Services
        </h3>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: 'Sahasranama Archana',
              price: '₹101',
            },
            {
              title: 'Abhishekam',
              price: '₹501',
            },
            {
              title: 'Kalyana Utsavam',
              price: '₹1001',
            },
          ].map((pooja, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-xl p-8 hover:scale-105 transition"
            >
              <h4 className="text-2xl font-bold mb-4">{pooja.title}</h4>
              <p className="text-3xl text-orange-700 font-bold mb-6">
                {pooja.price}
              </p>

              <button className="w-full bg-orange-700 text-white py-3 rounded-xl hover:bg-orange-800">
                Book Pooja
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Rooms */}
      <section id="rooms" className="py-20 bg-[#fffaf4] px-6">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl font-bold text-center text-orange-800 mb-12">
            Temple Rooms
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Dormitory',
                price: '₹400/night',
              },
              {
                name: 'Standard Room',
                price: '₹800/night',
              },
              {
                name: 'Deluxe Room',
                price: '₹1500/night',
              },
            ].map((room, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl shadow-xl overflow-hidden"
              >
                <img
                  src="https://assets.simplotel.com/simplotel/image/upload/w_5000,h_3391/x_0,y_289,w_5000,h_2813,r_0,c_crop/q_80,w_900,dpr_1,f_auto,fl_progressive,c_limit/indie-stays-mumbai-international-airport/DSC_4538_9b49d5ce?1776297600190"
                  alt="Room"
                  className="h-60 w-full object-cover"
                />

                <div className="p-6">
                  <h4 className="text-2xl font-bold mb-2">{room.name}</h4>
                  <p className="text-orange-700 text-xl mb-6 font-semibold">
                    {room.price}
                  </p>

                  <button className="w-full bg-orange-700 text-white py-3 rounded-xl hover:bg-orange-800">
                    Book Room
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6 max-w-5xl mx-auto">
        <h3 className="text-4xl font-bold text-center text-orange-800 mb-12">
          Frequently Asked Questions
        </h3>

        <div className="space-y-6">
          {[
            'What is temple timing?',
            'Can I book poojas online?',
            'Are rooms available near the temple?',
            'How to reach Kondagattu Temple?',
          ].map((faq, index) => (
            <div key={index} className="bg-white rounded-2xl shadow p-6">
              <h4 className="text-xl font-semibold">{faq}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-[#3d2418] text-white py-12 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">
          <div>
            <h4 className="text-2xl font-bold mb-4">Kondagattu Temple</h4>
            <p>
              Sacred temple dedicated to Lord Hanuman located in Telangana.
            </p>
          </div>

          <div>
            <h4 className="text-2xl font-bold mb-4">Quick Links</h4>
            <div className="space-y-2">
              <p>Darshan Booking</p>
              <p>Pooja Booking</p>
              <p>Room Reservation</p>
            </div>
          </div>

          <div>
            <h4 className="text-2xl font-bold mb-4">Contact</h4>
            <p>Email: info@kondagattutemple.com</p>
            <p>Phone: +91 98765 43210</p>
          </div>
        </div>

        <div className="text-center mt-10 border-t border-white/20 pt-6">
          © 2026 Kondagattu Temple. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
}
