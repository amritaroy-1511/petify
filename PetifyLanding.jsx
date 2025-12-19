import React, { useState } from 'react';
import { Heart, ShoppingBag, Stethoscope, Home, MessageCircle, Sparkles, CheckCircle, Menu, X } from 'lucide-react';

export default function PetifyLanding() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSubmit = () => {
    if (email) {
      setSubmitted(true);
      console.log('Email submitted:', email);
      setTimeout(() => {
        setEmail('');
        setSubmitted(false);
      }, 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md shadow-sm fixed w-full z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Heart className="w-8 h-8 text-purple-600" fill="currentColor" />
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Petify
              </span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#features" className="text-gray-700 hover:text-purple-600 transition">Features</a>
              <a href="#how-it-works" className="text-gray-700 hover:text-purple-600 transition">How It Works</a>
              <a href="#community" className="text-gray-700 hover:text-purple-600 transition">Community</a>
              <a href="#signup" className="bg-purple-600 text-white px-6 py-2 rounded-full hover:bg-purple-700 transition">
                Join Waitlist
              </a>
            </div>
            <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-3 space-y-3">
              <a href="#features" className="block text-gray-700 hover:text-purple-600">Features</a>
              <a href="#how-it-works" className="block text-gray-700 hover:text-purple-600">How It Works</a>
              <a href="#community" className="block text-gray-700 hover:text-purple-600">Community</a>
              <a href="#signup" className="block bg-purple-600 text-white px-6 py-2 rounded-full text-center">
                Join Waitlist
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-block mb-4 px-4 py-2 bg-purple-100 rounded-full text-purple-700 text-sm font-semibold">
            🐾 Coming Soon to Bangladesh
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Everything Your Pet Needs,
            <span className="block bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              All in One Place
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            From food and toys to vet consultations and community support—Petify is the super app every pet parent in Bangladesh has been waiting for.
          </p>
          <div className="max-w-md mx-auto flex gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-full border-2 border-purple-200 focus:border-purple-600 focus:outline-none"
            />
            <button
              onClick={handleSubmit}
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-semibold hover:shadow-lg transition-all"
            >
              Join Waitlist
            </button>
          </div>
          {submitted && (
            <div className="mt-4 flex items-center justify-center gap-2 text-green-600">
              <CheckCircle className="w-5 h-5" />
              <span>Thanks! We'll notify you when we launch.</span>
            </div>
          )}
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              We Understand Your Struggles
            </h2>
            <p className="text-xl text-gray-600">
              Being a pet parent in Bangladesh comes with unique challenges
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-purple-50 p-8 rounded-2xl">
              <div className="text-4xl mb-4">😕</div>
              <h3 className="text-xl font-bold mb-3">Where to Start?</h3>
              <p className="text-gray-600">
                "What food should I buy? What accessories does my pet actually need?" The information is scattered everywhere.
              </p>
            </div>
            <div className="bg-pink-50 p-8 rounded-2xl">
              <div className="text-4xl mb-4">💸</div>
              <h3 className="text-xl font-bold mb-3">Expensive Vet Visits</h3>
              <p className="text-gray-600">
                A simple question costs you a full vet consultation. You need quick, trusted advice without breaking the bank.
              </p>
            </div>
            <div className="bg-orange-50 p-8 rounded-2xl">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-xl font-bold mb-3">No Trusted Platform</h3>
              <p className="text-gray-600">
                Scattered Facebook groups, random shops, unreliable sellers. You deserve better for your furry friend.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Everything You Need, One App
            </h2>
            <p className="text-xl text-gray-600">
              Six powerful features designed for pet parents
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <ShoppingBag className="w-8 h-8" />,
                title: "Pet Marketplace",
                description: "Premium food, medicines, toys, and accessories from verified sellers. Everything delivered to your door.",
                color: "purple"
              },
              {
                icon: <Stethoscope className="w-8 h-8" />,
                title: "Vet Consultations",
                description: "Book appointments with verified veterinarians. Get quick answers without the hefty consultation fees.",
                color: "pink"
              },
              {
                icon: <Home className="w-8 h-8" />,
                title: "Pet Housing & Accessories",
                description: "Find the perfect bed, crate, or furniture for your pet. Make them comfortable in their home.",
                color: "orange"
              },
              {
                icon: <Heart className="w-8 h-8" />,
                title: "Toys & Treats",
                description: "Curated selection of safe, fun toys and healthy treats. Keep your pet happy and entertained.",
                color: "purple"
              },
              {
                icon: <MessageCircle className="w-8 h-8" />,
                title: "Community Support",
                description: "Connect with experienced pet owners. Get advice, share stories, and never feel alone in your journey.",
                color: "pink"
              },
              {
                icon: <Sparkles className="w-8 h-8" />,
                title: "AI Pet Assistant",
                description: "Quick answers to basic health queries. Get instant guidance before deciding if you need a vet.",
                color: "orange"
              }
            ].map((feature, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
                <div className={`inline-block p-3 bg-${feature.color}-100 rounded-xl text-${feature.color}-600 mb-4`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Simple, Fast, Reliable
            </h2>
            <p className="text-xl text-gray-600">
              Getting started takes less than 2 minutes
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-bold mb-3">Create Your Profile</h3>
              <p className="text-gray-600">
                Sign up and tell us about your pet. Create a profile for Fluffy, Oreo, or yourself!
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-pink-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-bold mb-3">Explore & Shop</h3>
              <p className="text-gray-600">
                Browse verified products, book vet appointments, or ask the community for advice.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-bold mb-3">Happy Pets, Happy You</h3>
              <p className="text-gray-600">
                Get everything delivered, connect with vets, and become part of Bangladesh's pet parent community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section id="community" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-12 text-white text-center">
            <h2 className="text-4xl font-bold mb-4">
              Join Bangladesh's Growing Pet Parent Community
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Share experiences, get advice, and never feel alone on your pet parenting journey
            </p>
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div>
                <div className="text-4xl font-bold mb-2">500+</div>
                <div className="opacity-90">Early Supporters</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">50+</div>
                <div className="opacity-90">Verified Vets Ready</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">1000+</div>
                <div className="opacity-90">Products Curated</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SDG Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Building a Better Future
            </h2>
            <p className="text-xl text-gray-600">
              Aligned with UN Sustainable Development Goals
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { num: "3", title: "Good Health & Well-being", desc: "Improving pet healthcare access" },
              { num: "8", title: "Economic Growth", desc: "Supporting local pet businesses" },
              { num: "9", title: "Innovation", desc: "Building digital infrastructure" },
              { num: "12", title: "Responsible Consumption", desc: "Promoting sustainable pet care" }
            ].map((sdg, idx) => (
              <div key={idx} className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">SDG {sdg.num}</div>
                <h4 className="font-bold mb-2">{sdg.title}</h4>
                <p className="text-sm text-gray-600">{sdg.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="signup" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Be Among the First to Experience Petify
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Join our waitlist and get exclusive early access when we launch
          </p>
          <div className="max-w-md mx-auto flex gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-full border-2 border-purple-200 focus:border-purple-600 focus:outline-none"
            />
            <button
              onClick={handleSubmit}
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-semibold hover:shadow-lg transition-all"
            >
              Join Now
            </button>
          </div>
          {submitted && (
            <div className="mt-4 flex items-center justify-center gap-2 text-green-600">
              <CheckCircle className="w-5 h-5" />
              <span>You're on the list! We'll be in touch soon.</span>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Heart className="w-8 h-8 text-purple-400" fill="currentColor" />
            <span className="text-2xl font-bold">Petify</span>
          </div>
          <p className="text-gray-400 mb-4">
            Made with ❤️ for pet parents in Bangladesh
          </p>
          <p className="text-sm text-gray-500">
            © 2024 Petify. All rights reserved. Coming soon to Dhaka and beyond.
          </p>
        </div>
      </footer>
    </div>
  );
}
