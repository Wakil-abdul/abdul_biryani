import React, { useState, useEffect } from 'react';
import { TableReservation } from '../types';
import { Calendar, Clock, Users, Sparkles, Check, CheckCircle, Trash2, CalendarDays, ClipboardList } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Reservations() {
  const [reservations, setReservations] = useState<TableReservation[]>([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('7:30 PM');
  const [guests, setGuests] = useState<number>(4);
  const [notes, setNotes] = useState('');
  const [success, setSuccess] = useState(false);

  // Load bookings from local storage
  useEffect(() => {
    const saved = localStorage.getItem('abduls_reservations');
    if (saved) {
      try {
        setReservations(JSON.parse(saved));
      } catch (e) {
        console.error("Error loading reservations:", e);
      }
    }
  }, []);

  // Save bookings to local storage
  const saveReservations = (updated: TableReservation[]) => {
    setReservations(updated);
    localStorage.setItem('abduls_reservations', JSON.stringify(updated));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !date) return;

    const newBooking: TableReservation = {
      id: 'RES-' + Math.floor(1000 + Math.random() * 9000),
      name,
      email,
      phone,
      date,
      time,
      guests,
      specialRequests: notes,
      status: 'confirmed'
    };

    const updated = [newBooking, ...reservations];
    saveReservations(updated);

    // Reset Form
    setName('');
    setEmail('');
    setPhone('');
    setDate('');
    setTime('7:30 PM');
    setGuests(4);
    setNotes('');

    // Trigger Success Toast/State
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3500);
  };

  const handleCancel = (id: string) => {
    const updated = reservations.filter(res => res.id !== id);
    saveReservations(updated);
  };

  const timeSlots = [
    '12:30 PM', '1:30 PM', '2:30 PM', 
    '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM'
  ];

  return (
    <div className="bg-neutral-50 text-neutral-900 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center space-x-1.5 bg-orange-100 text-brand-red px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Table Reservation</span>
          </div>
          <h2 className="text-3xl sm:text-4.5xl font-serif font-black tracking-tight text-neutral-900">
            Secure a Table at Abdul's Palace
          </h2>
          <p className="text-neutral-500 max-w-xl mx-auto text-sm sm:text-base">
            Skip the lines and dine in royal comfort. Witness Chef Abdul’s live kitchen where sealed clay handis are opened directly onto your brass plates.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Reservation Form - Left */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-neutral-100">
            <h3 className="text-lg font-serif font-bold text-neutral-900 flex items-center gap-2 mb-6">
              <CalendarDays className="w-5 h-5 text-brand-orange" />
              <span>Imperial Booking Form</span>
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider block">Noble Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter full name"
                    className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/40 focus:border-brand-orange transition-all"
                  />
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider block">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter email address"
                    className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/40 focus:border-brand-orange transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Phone */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider block">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone with country code"
                    className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/40 focus:border-brand-orange transition-all"
                  />
                </div>

                {/* Date */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider block">Select Date</label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/40 focus:border-brand-orange transition-all text-neutral-700"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Number of Guests */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider block">Number of Guests</label>
                  <div className="flex gap-2">
                    {[2, 4, 6, 8, 12].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setGuests(num)}
                        className={`flex-1 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                          guests === num
                            ? 'bg-brand-orange border-transparent text-white shadow-sm'
                            : 'bg-neutral-50 hover:bg-neutral-100 text-neutral-600 border-neutral-200'
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time Slot */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider block">Time Slot</label>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/40 focus:border-brand-orange transition-all text-neutral-700 cursor-pointer"
                  >
                    {timeSlots.map(slot => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Special Requests */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider block">Special requests (Optional)</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Anniversaries, birthdays, diet preferences (gluten-free, high-chair, etc.)..."
                  rows={3}
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/40 focus:border-brand-orange transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-brand-orange to-brand-amber hover:from-brand-orange hover:to-brand-red text-neutral-950 font-display font-black text-xs uppercase tracking-widest rounded-xl transition-all shadow-md shadow-orange-500/5 flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>Request Confirmed Seat</span>
              </button>

            </form>

            {/* Success Notification overlay */}
            <AnimatePresence>
              {success && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="mt-4 bg-emerald-50 border border-emerald-200 p-4 rounded-2xl flex items-start space-x-3"
                >
                  <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-emerald-800">Seat reserved successfully!</h4>
                    <p className="text-xs text-emerald-600 mt-0.5">Your royal reservation has been recorded. Check your records on the right side pane.</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Reserved list - Right */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 shadow-md border border-neutral-100 min-h-[300px]">
            <h3 className="text-lg font-serif font-bold text-neutral-900 flex items-center gap-2 mb-6">
              <ClipboardList className="w-5 h-5 text-brand-orange" />
              <span>Your Active Bookings</span>
            </h3>

            {reservations.length > 0 ? (
              <div className="space-y-4 max-h-[420px] overflow-y-auto pr-1">
                {reservations.map((res) => (
                  <div
                    key={res.id}
                    className="bg-neutral-50 border border-neutral-100 p-4 rounded-2xl relative space-y-3 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <span className="text-[10px] bg-emerald-100 text-emerald-800 font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider">
                          {res.status}
                        </span>
                        <h4 className="text-sm font-bold text-neutral-800 mt-1.5">{res.name}</h4>
                      </div>
                      <button
                        onClick={() => handleCancel(res.id)}
                        className="text-neutral-400 hover:text-red-500 transition-colors cursor-pointer"
                        title="Cancel reservation"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-xs text-neutral-500 font-medium">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-3.5 h-3.5 text-brand-orange" />
                        <span className="truncate">{res.date}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3.5 h-3.5 text-brand-orange" />
                        <span>{res.time}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="w-3.5 h-3.5 text-brand-orange" />
                        <span>{res.guests} seats</span>
                      </div>
                    </div>

                    {res.specialRequests && (
                      <p className="text-[11px] text-neutral-400 italic font-normal bg-white p-2.5 rounded-xl border border-neutral-200/40">
                        "{res.specialRequests}"
                      </p>
                    )}

                    <span className="absolute bottom-4 right-4 text-[10px] font-mono font-bold text-neutral-400">
                      ID: {res.id}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 space-y-4">
                <CalendarDays className="w-12 h-12 text-neutral-200 mx-auto" />
                <p className="text-sm font-semibold text-neutral-400">No active bookings found.</p>
                <p className="text-neutral-400 text-xs max-w-xs mx-auto">Fill out the form on the left to request your reserved seat in our dine-in hall.</p>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
