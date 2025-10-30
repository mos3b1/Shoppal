"use client";
import React, { useState } from 'react';

const NewsletterSubscribe = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = () => {
    if (email) {
      console.log('Subscribed with email:', email);
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubscribe();
    }
  };

  return (
    <div className="bg-gradient-to-r from-blue-50 to-blue-100 py-12">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-3">
            Subscribe to our newsletter
          </h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            Subscribe for early alerts, seasonal deals, surprise rewards, exclusive perks,<br />
            and insider updates—never miss what matters most.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Enter your email"
            className="flex-1 px-5 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-orange-500 transition text-gray-700"
          />
          <button
            onClick={handleSubscribe}
            className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3 rounded-lg transition duration-300 whitespace-nowrap"
          >
            Subscribe
          </button>
        </div>

        {subscribed && (
          <div className="mt-4 text-center">
            <p className="text-green-600 font-semibold">
              ✓ Thank you for subscribing!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NewsletterSubscribe;