'use client';
import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';

// Simple Star Icon Component
const StarIcon = ({ filled, onClick }: { filled: boolean, onClick: () => void}) => (
  <svg
    onClick={onClick}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill={filled ? "#e09e3e" : "none"} // Orange when filled, transparent when empty
    stroke={filled ? "#e09e3e" : "#666"} // Orange stroke when filled, gray when empty
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-8 h-8 cursor-pointer transition-transform hover:scale-110"
  >
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

export default function FeedbackModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void}) {
  const form = useRef<HTMLFormElement>(null);
  const [rating, setRating] = useState(0);
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState('');

  if (!isOpen) return null;

  const sendFeedback = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSending(true);

    // ⚠️ Use your SAME Service/Public Key, but maybe a NEW Template ID for feedback
    const SERVICE_ID = "service_jh2bnqq"; 
    const TEMPLATE_ID = "template_6kcedjn"; 
    const PUBLIC_KEY = "aj0tniUVx4BFFyfCl";

    if (form.current) {
        emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
          .then(() => {
            setStatus('Thanks for your feedback!');
            setIsSending(false);
            setTimeout(() => {
              setStatus('');
              onClose(); // Close modal automatically after success
              setRating(0); // Reset stars
            }, 2000);
          }, (error) => {
            setStatus('Failed to send. Try again.');
            setIsSending(false);
            console.error(error.text);
          });
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-[#1a1a1a] p-6 rounded-lg w-full max-w-md border border-gray-800 shadow-xl">
        
        <h2 className="text-white text-xl font-semibold mb-1">Share Your Feedback</h2>
        <p className="text-gray-400 text-sm mb-6">Help us improve your experience</p>

        <form ref={form} onSubmit={sendFeedback}>
          {/* 🌟 HIDDEN INPUT to send the star count to EmailJS */}
          <input type="hidden" name="rating" value={rating} />
          
          {/* Star Rating Section */}
          <div className="mb-6">
            <p className="text-white mb-3 text-sm font-medium">How was your experience?</p>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <StarIcon 
                  key={star} 
                  filled={star <= rating} 
                  onClick={() => setRating(star)} 
                />
              ))}
            </div>
          </div>

          {/* Comment Section */}
          <div className="mb-6">
            <label className="text-white text-sm font-medium mb-2 block">Additional Comments</label>
            <textarea
              name="message" // Matches {{message}} in your template
              placeholder="Tell us more about your experience..."
              className="w-full bg-[#2a2a2a] border border-gray-700 text-white p-3 rounded h-32 focus:outline-none focus:border-[#e09e3e] resize-none placeholder-gray-500"
              required
            ></textarea>
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-white bg-transparent hover:bg-white/10 rounded transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSending || rating === 0}
              className={`px-6 py-2 rounded font-medium transition-all ${
                isSending || rating === 0
                  ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                  : 'bg-[#e09e3e] hover:bg-[#c98d34] text-black'
              }`}
            >
              {isSending ? 'Sending...' : 'Submit'}
            </button>
          </div>

          {status && <p className="text-green-400 text-center mt-4 text-sm">{status}</p>}
        </form>
      </div>
    </div>
  );
}
