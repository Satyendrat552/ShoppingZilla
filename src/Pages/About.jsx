import React from 'react';
import { Users, Target, Award, ArrowRight } from 'lucide-react';

const About = () => {
  // Team members data
  const teamMembers = [
    {
      name: "Aarav Sharma",
      role: "Founder & CEO",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=256&h=256"
    },
    {
      name: "Priya Patel",
      role: "Head of Design",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=256&h=256"
    },
    {
      name: "Rohan Das",
      role: "Lead Developer",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=256&h=256"
    }
  ];

  // Core values data
  const values = [
    {
      icon: <Target className="w-6 h-6 text-blue-600" />,
      title: "Our Mission",
      description: "We help our clients scale their businesses by providing exceptional digital solutions."
    },
    {
      icon: <Users className="w-6 h-6 text-blue-600" />,
      title: "User First",
      description: "Our users' convenience and experience always come first. We create simple, intuitive, and effective designs that make every interaction seamless."
    },
    {
      icon: <Award className="w-6 h-6 text-blue-600" />,
      title: "Quality Delivery",
      description: "We never compromise on quality. Every project is delivered with the highest standards of excellence."
    }
  ];

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
           Who We Are & What We Do
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto">
         We are a team that combines technology and creativity to turn your ideas into reality.
          </p>
        </div>
      </section>

      {/* Intro Section with Stats */}
      <section className="max-w-6xl mx-auto py-16 px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Our Journey</h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              We started in a small room with a simple mission: to solve real-world problems using clean code and outstanding design. Today, we collaborate with clients across the globe.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              We go beyond developing websites and applications by creating meaningful digital experiences that make a lasting impression.
            </p>
            <button className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2.5 rounded-lg transition-colors shadow-sm">
              Explore Our Work <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          
          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center">
              <span className="block text-4xl font-extrabold text-blue-600 mb-2">5+</span>
              <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Experience (Years)</span>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center">
              <span className="block text-4xl font-extrabold text-blue-600 mb-2">150+</span>
              <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Projects Delivered</span>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center">
              <span className="block text-4xl font-extrabold text-blue-600 mb-2">50+</span>
              <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Happy Clients</span>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center">
              <span className="block text-4xl font-extrabold text-blue-600 mb-2">15+</span>
              <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Team Experts</span>
            </div>
          </div>
        </div>
      </section>

      <hr className="border-gray-200 max-w-6xl mx-auto" />

      {/* Core Values Section */}
      <section className="max-w-6xl mx-auto py-16 px-4">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">Our Core Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((val, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
                {val.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">{val.title}</h3>
              <p className="text-gray-600 leading-relaxed">{val.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4 text-gray-900">The People Behind Our Success</h2>
          <p className="text-center text-gray-500 max-w-xl mx-auto mb-12">
        Get to know the talented professionals who work every day to create outstanding digital products and experiences.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="text-center group">
                <div className="relative inline-block mb-4 overflow-hidden rounded-2xl shadow-sm">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-48 h-48 object-cover object-center grayscale group-hover:grayscale-0 transition-all duration-300 transform group-hover:scale-105"
                  />
                </div>
                <h3 className="text-lg font-bold text-gray-950">{member.name}</h3>
                <p className="text-sm font-medium text-blue-600">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;