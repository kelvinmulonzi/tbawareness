'use client';

import React from 'react';
import { Heart, Users, Target, Shield, Award, TrendingUp, MapPin, Calendar, CheckCircle, Lightbulb, Handshake, Eye } from 'lucide-react';

export default function AboutPage() {
  const values = [
    { 
      icon: Handshake, 
      title: "Collaboration", 
      description: "Working together with communities, partners, and stakeholders to achieve shared goals",
      color: "from-blue-500 to-cyan-500"
    },
    { 
      icon: Shield, 
      title: "Equity", 
      description: "Ensuring fair and equal access to TB prevention, treatment, and care for all community members",
      color: "from-teal-500 to-emerald-500"
    },
    { 
      icon: Lightbulb, 
      title: "Innovation", 
      description: "Embracing creative and evidence-based solutions to address TB challenges effectively",
      color: "from-purple-500 to-pink-500"
    },
    { 
      icon: Eye, 
      title: "Transparency & Accountability", 
      description: "Maintaining openness, integrity, and responsibility in all our operations and partnerships",
      color: "from-orange-500 to-red-500"
    }
  ];

  const timeline = [
    {
      year: "2009",
      title: "Foundation",
      description: "Pamoja TB Group was formed by a dedicated group of TB survivors and community health workers committed to fighting tuberculosis",
      icon: Users
    },
    {
      year: "2013",
      title: "Official Registration",
      description: "Officially registered as a Community-Based Organization (CBO), establishing our legal framework for expanded impact",
      icon: Award
    },
    {
      year: "2015-2020",
      title: "Community Expansion",
      description: "Grew our reach across Nairobi County, training volunteers and establishing partnerships with health facilities",
      icon: TrendingUp
    },
    {
      year: "Present",
      title: "Continued Impact",
      description: "Serving diverse communities across Nairobi County with comprehensive TB programs and national expansion potential",
      icon: Target
    }
  ];

  const highlights = [
    { label: "Established", value: "2009", sublabel: "16 years of service" },
    { label: "Registered", value: "2013", sublabel: "CBO Status" },
    { label: "Headquarters", value: "Kangemi", sublabel: "Westlands, Nairobi" },
    { label: "Coverage", value: "Nairobi", sublabel: "County-wide" }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-cyan-500 to-teal-500 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden opacity-10">
          <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-white rounded-full blur-3xl"></div>
          <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 text-white font-semibold mb-6">
              <CheckCircle className="w-4 h-4" />
              Community-Based Organization
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold mb-6">About Pamoja TB Group</h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto">
              A non-governmental, non-profit, non-political, and non-sectarian organization dedicated to building a TB-free community
            </p>
          </div>
        </div>
      </section>

      {/* Quick Facts */}
      <section className="py-12 bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {highlights.map((item, index) => (
              <div key={index} className="text-center">
                <div className="text-sm text-gray-500 mb-1">{item.label}</div>
                <div className="text-3xl font-bold text-blue-600 mb-1">{item.value}</div>
                <div className="text-sm text-gray-600">{item.sublabel}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                  Who We Are
                </div>
                <h2 className="text-4xl font-bold text-gray-900 mb-6">Building Healthier Communities Together</h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  Pamoja TB Group is a Community-Based Organization (CBO) established in 2009 and officially registered in 2013. Based at Kangemi Health Centre in Westlands, Nairobi, we are committed to creating a healthy community free from tuberculosis.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  As a non-governmental, non-profit, non-political, and non-sectarian organization, we work collaboratively with communities, health facilities, and partners across Nairobi County to provide comprehensive TB awareness, prevention, treatment support, and advocacy services.
                </p>
                <div className="flex items-center gap-4 pt-4">
                  <div className="flex items-center gap-2 text-gray-700">
                    <MapPin className="w-5 h-5 text-blue-600" />
                    <span className="font-medium">Kangemi Health Centre, Westlands</span>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                  <img 
                    src="/api/placeholder/600/700" 
                    alt="Community health workers" 
                    className="w-full h-[500px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                  
                  {/* Floating badge */}
                  <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-2xl p-6 shadow-xl">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                        <Heart className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <div className="font-bold text-gray-900 text-lg">Community First</div>
                        <div className="text-gray-600">Serving TB-affected communities since 2009</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">Our Vision & Mission</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Guided by a clear vision and mission to transform community health
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="group relative bg-white rounded-3xl p-10 shadow-lg hover:shadow-2xl transition-all overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-full -mr-20 -mt-20 opacity-50 group-hover:scale-110 transition-transform"></div>
                <div className="relative z-10">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Target className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold mb-4 text-gray-900">Our Vision</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    A healthy community free from Tuberculosis
                  </p>
                </div>
              </div>

              <div className="group relative bg-white rounded-3xl p-10 shadow-lg hover:shadow-2xl transition-all overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-teal-100 to-emerald-100 rounded-full -mr-20 -mt-20 opacity-50 group-hover:scale-110 transition-transform"></div>
                <div className="relative z-10">
                  <div className="w-20 h-20 bg-gradient-to-br from-teal-500 to-emerald-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Heart className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold mb-4 text-gray-900">Our Mission</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    To contribute to the sustained improvement of health and wellbeing of TB affected communities
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">Our Core Values</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                The principles that guide our work and define our commitment to communities
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <div 
                    key={index}
                    className="group relative bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 hover:shadow-2xl transition-all duration-300 border-2 border-gray-100 hover:border-transparent overflow-hidden"
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${value.color} opacity-0 group-hover:opacity-5 transition-opacity`}></div>
                    <div className="relative z-10">
                      <div className={`w-16 h-16 bg-gradient-to-br ${value.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold mb-4 text-gray-900">{value.title}</h3>
                      <p className="text-gray-600 leading-relaxed text-lg">{value.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">Our Journey</h2>
              <p className="text-xl text-gray-600">
                From grassroots beginnings to community-wide impact
              </p>
            </div>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-teal-500 hidden md:block"></div>

              <div className="space-y-12">
                {timeline.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div key={index} className="relative flex gap-8">
                      {/* Timeline dot */}
                      <div className="hidden md:flex flex-shrink-0 w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full items-center justify-center shadow-lg z-10">
                        <Icon className="w-8 h-8 text-white" />
                      </div>

                      {/* Content card */}
                      <div className="flex-1 bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all border-l-4 border-blue-500">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="md:hidden w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-blue-600">{item.year}</div>
                            <h3 className="text-xl font-bold text-gray-900">{item.title}</h3>
                          </div>
                        </div>
                        <p className="text-gray-600 leading-relaxed text-lg">{item.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-teal-600 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Join Our Mission
            </h2>
            <p className="text-xl md:text-2xl text-white/90 mb-10 leading-relaxed">
              Together, we can build a TB-free community. Partner with us, volunteer, or support our programs to make a lasting impact.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-10 py-5 bg-white text-blue-600 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all">
                Get Involved
              </button>
              <button className="px-10 py-5 bg-white/10 backdrop-blur-sm text-white rounded-full font-bold text-lg border-2 border-white/30 hover:bg-white/20 transition-all">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}