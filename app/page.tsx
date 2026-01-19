"use client";

import React, { useState, useEffect } from 'react';
import { Heart, Users, Target, Shield, Award, TrendingUp, ArrowRight, Check, MessageCircle, Calendar, Phone, Mail, MapPin } from 'lucide-react';

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const values = [
    { icon: Users, title: "Collaboration", description: "Working together with communities, partners, and stakeholders" },
    { icon: Shield, title: "Equity", description: "Ensuring fair access to TB prevention and treatment for all" },
    { icon: TrendingUp, title: "Innovation", description: "Embracing creative solutions to combat tuberculosis" },
    { icon: Award, title: "Transparency", description: "Maintaining accountability in all our operations" }
  ];

  const programs = [
    { 
      title: "TB Awareness & Education", 
      description: "Community outreach, school sensitization, and education for vulnerable populations",
      impact: "50,000+ people reached annually",
      color: "from-blue-500 to-cyan-500"
    },
    { 
      title: "Prevention & Treatment", 
      description: "Screening, testing, preventive therapy, and treatment adherence support",
      impact: "5,000+ patients supported",
      color: "from-teal-500 to-emerald-500"
    },
    { 
      title: "Advocacy & Rights", 
      description: "Policy advocacy, anti-discrimination efforts, and legal framework support",
      impact: "Policy changes at county level",
      color: "from-purple-500 to-pink-500"
    },
    { 
      title: "Community Systems", 
      description: "Training volunteers, strengthening governance, and data-driven improvement",
      impact: "200+ volunteers trained",
      color: "from-orange-500 to-red-500"
    }
  ];

  const stats = [
    { number: "15+", label: "Years of Impact", sublabel: "Since 2009" },
    { number: "50K+", label: "Lives Touched", sublabel: "Through awareness" },
    { number: "5K+", label: "Patients Supported", sublabel: "Treatment & care" },
    { number: "200+", label: "Active Volunteers", sublabel: "Community health workers" }
  ];

  const beneficiaries = [
    "TB-affected persons",
    "People Living with HIV",
    "Children under 5",
    "Pregnant women",
    "Youth",
    "Persons with disabilities",
    "Vulnerable communities"
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-600 via-cyan-500 to-teal-500">
        {/* Animated background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-white/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-white/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        </div>

        <div className="container relative z-10 mx-auto px-4 md:px-6 py-20">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className={`flex flex-col justify-center space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 text-white font-semibold w-fit">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                Community-Based Organization
              </div>
              
              <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight">
                Together We Can
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-orange-200">
                  End TB
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-xl">
                Building a healthy community free from Tuberculosis through awareness, prevention, and compassionate support since 2009.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="group px-8 py-4 bg-white text-blue-600 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all flex items-center justify-center gap-2">
                  Get Involved
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-full font-bold text-lg border-2 border-white/30 hover:bg-white/20 transition-all">
                  Our Impact
                </button>
              </div>

              <div className="flex gap-6 pt-4">
                <div className="flex items-center gap-2 text-white/90">
                  <Check className="w-5 h-5" />
                  <span className="font-medium">Ministry Approved</span>
                </div>
                <div className="flex items-center gap-2 text-white/90">
                  <Check className="w-5 h-5" />
                  <span className="font-medium">Non-Profit CBO</span>
                </div>
              </div>
            </div>

            <div className={`relative transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="/assets/conference.jpg" 
                  alt="Community outreach" 
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                
                {/* Floating stats card */}
                <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-md rounded-2xl p-6 shadow-xl">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-600">15+</div>
                      <div className="text-sm text-gray-600">Years</div>
                    </div>
                    <div className="text-center border-x border-gray-200">
                      <div className="text-3xl font-bold text-teal-600">50K+</div>
                      <div className="text-sm text-gray-600">Reached</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-purple-600">5K+</div>
                      <div className="text-sm text-gray-600">Supported</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-6">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold mb-4 text-gray-900">Our Vision</h2>
                <p className="text-xl text-gray-600 leading-relaxed">
                  A healthy community free from Tuberculosis
                </p>
              </div>

              <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-emerald-500 rounded-2xl flex items-center justify-center mb-6">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold mb-4 text-gray-900">Our Mission</h2>
                <p className="text-xl text-gray-600 leading-relaxed">
                  To contribute to the sustained improvement of health and wellbeing of TB affected communities
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide our work and impact in communities
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div 
                  key={index}
                  className="group relative bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-blue-200 hover:-translate-y-2"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-gray-900">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">Our Programs</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive initiatives addressing TB prevention, treatment, and community support
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {programs.map((program, index) => (
              <div 
                key={index}
                className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`h-2 bg-gradient-to-r ${program.color}`}></div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-4 text-gray-900">{program.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{program.description}</p>
                  <div className={`inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${program.color} text-white rounded-full text-sm font-semibold`}>
                    <TrendingUp className="w-4 h-4" />
                    {program.impact}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Serve Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">Who We Serve</h2>
              <p className="text-xl text-gray-600">
                Supporting diverse communities with tailored TB prevention and care
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {beneficiaries.map((beneficiary, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 hover:shadow-lg transition-all hover:scale-105"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Check className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-gray-800 font-semibold">{beneficiary}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-teal-600 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl md:text-6xl font-extrabold mb-2">{stat.number}</div>
                <div className="text-xl font-semibold mb-1">{stat.label}</div>
                <div className="text-white/80">{stat.sublabel}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
              Join Us in the Fight Against TB
            </h2>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed">
              Whether through volunteering, partnership, or support, there are many ways to contribute to a TB-free community
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all">
                <Users className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-3">Volunteer</h3>
                <p className="text-gray-600 mb-4">Join our community health workers</p>
                <button className="text-blue-600 font-semibold hover:underline">Learn More →</button>
              </div>
              
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all">
                <Heart className="w-12 h-12 text-teal-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-3">Partner</h3>
                <p className="text-gray-600 mb-4">Collaborate with us on initiatives</p>
                <button className="text-teal-600 font-semibold hover:underline">Get Started →</button>
              </div>
              
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all">
                <MessageCircle className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-3">Support</h3>
                <p className="text-gray-600 mb-4">Help us reach more communities</p>
                <button className="text-purple-600 font-semibold hover:underline">Contact Us →</button>
              </div>
            </div>

            <button className="px-10 py-5 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-full font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all">
              Get Involved Today
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-blue-600 to-teal-600 rounded-3xl p-12 text-white shadow-2xl">
            <div className="text-center mb-10">
              <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
              <p className="text-xl text-white/90">
                Headquartered at Kangemi Health Centre, Westlands, Nairobi
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <MapPin className="w-10 h-10 mx-auto mb-3" />
                <div className="font-semibold mb-2">Location</div>
                <div className="text-white/90 text-sm">Kangemi Health Centre<br/>Westlands, Nairobi</div>
              </div>
              <div>
                <Phone className="w-10 h-10 mx-auto mb-3" />
                <div className="font-semibold mb-2">Phone</div>
                <div className="text-white/90 text-sm">Contact us for inquiries</div>
              </div>
              <div>
                <Mail className="w-10 h-10 mx-auto mb-3" />
                <div className="font-semibold mb-2">Email</div>
                <div className="text-white/90 text-sm">Reach out anytime</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}