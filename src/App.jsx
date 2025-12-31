// Make sure to install: npm install react-responsive-carousel
import './App.css';
import React, { useState, useEffect } from 'react';

// Import Carousel components
import { Carousel } from 'react-responsive-carousel';
import "react-responsive-carousel/lib/styles/carousel.min.css";

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [activeAcademicsTab, setActiveAcademicsTab] = useState('overview');
  const [activeGalleryTab, setActiveGalleryTab] = useState('sports');
  const [currentSlide, setCurrentSlide] = useState(0);

  // School Information
  const schoolInfo = {
    name: "SOFIA MEMORIAL SCHOOL",
    fullName: "SOFIA MEMORIAL SCHOOL(H.S)",
    address: "Khairakandi, Beniagram, Farakka, India, 742212",
    phone: "075839 94159",
    instagram: "sofia_memorial_school",
    boards: {
      junior: "CBSE (Class 1-8)",
      senior: "WBSE (Class 9-12)"
    }
  };

  // Carousel Images for Hero Section
  const carouselImages = [
    { 
      url: "/images/Building.png", 
      title: "School Building", 
      description: "Our beautiful campus",
      textColor: "text-white"
    },
    { 
      url: "/images/S1.jpg", 
      title: "Sports Activities", 
      description: "Students in action",
      textColor: "text-white"
    },
    { 
      url: "/images/e1.jpg", 
      title: "School Events", 
      description: "Cultural celebrations",
      textColor: "text-white"
    },
    { 
      url: "/images/ca1.jpg", 
      title: "Classroom Activities", 
      description: "Interactive learning",
      textColor: "text-white"
    },
  ];

  // Gallery Images Array
  const galleryImages = {
    sports: [
      { url: "/images/S1.jpg", title: "Sports Event 1", description: "Annual Sports Day" },
      { url: "/images/s2.jpg", title: "Sports Event 2", description: "Cricket Tournament" },
      { url: "/images/s3.jpg", title: "Sports Event 3", description: "Football Match" },
      { url: "/images/s4.jpg", title: "Sports Event 4", description: "Athletics Competition" },
      { url: "/images/s5.jpg", title: "Sports Event 5", description: "Badminton Championship" },
      { url: "/images/s6.jpg", title: "Sports Event 6", description: "Kabaddi Tournament" },
    ],
    events: [
      { url: "/images/e1.jpg", title: "Annual Day", description: "Cultural Program" },
      { url: "/images/e2.jpg", title: "Independence Day", description: "Flag Hoisting Ceremony" },
      { url: "/images/e3.jpg", title: "Republic Day", description: "Celebration" },
      { url: "/images/e4.jpg", title: "Teachers Day", description: "Student Performances" },
      { url: "/images/e5.jpg", title: "Science Exhibition", description: "Project Display" },
      { url: "/images/e6.jpg", title: "Art Competition", description: "Creative Works" },
    ],
    class: [
      { url: "/images/ca1.jpg", title: "Science Lab", description: "Practical Session" },
      { url: "/images/ca2.jpg", title: "Computer Class", description: "Coding Workshop" },
      { url: "/images/ca4.jpg", title: "Art Class", description: "Painting Session" },
      { url: "/images/ca3.jpg", title: "Math Class", description: "Group Learning" },
      { url: "/images/S1.jpg", title: "Language Class", description: "Debate Competition" },
      { url: "/images/s2.jpg", title: "Library Session", description: "Reading Time" },
    ],
    kids: [
      { url: "/images/ka1.jpg", title: "Play Area", description: "Fun Activities" },
      { url: "/images/ka2.jpg", title: "Story Time", description: "Nursery Class" },
      { url: "/images/ka3.jpg", title: "Art & Craft", description: "Creative Work" },
      { url: "/images/k4.jpg", title: "Music Class", description: "Rhythm Learning" },
      { url: "/images/ka5.jpg", title: "Dance Session", description: "Coordination Skills" },
      { url: "/images/ka6.jpg", title: "Outdoor Play", description: "Physical Development" },
    ]
  };

  // Handle scroll to show sections when navigated to
  useEffect(() => {
    const hash = window.location.hash;
    if (hash === '#academics') {
      setActiveSection('academics');
    } else if (hash === '#gallery') {
      setActiveSection('gallery');
    } else if (hash === '#contact') {
      setActiveSection('contact');
    }
  }, []);

  const handleNavClick = (section) => {
    setActiveSection(section);
    if (section === 'academics') {
      window.location.hash = '#academics';
    } else if (section === 'gallery') {
      window.location.hash = '#gallery';
    } else if (section === 'contact') {
      window.location.hash = '#contact';
    } else {
      window.location.hash = '';
    }
  };

  const handleSlideChange = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white font-sans text-gray-800">
      {/* --- Navigation --- */}
      <nav className="bg-gradient-to-r from-blue-900 to-blue-800 text-white sticky top-0 z-50 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-blue-900 font-bold text-xl">S</span>
                </div>
                <span className="text-2xl font-bold tracking-wider">{schoolInfo.name}</span>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-6">
                <button 
                  onClick={() => handleNavClick('home')}
                  className={`px-4 py-2 transition-all duration-300 font-medium ${activeSection === 'home' ? 'text-yellow-300 border-b-2 border-yellow-300' : 'hover:text-yellow-300 hover:border-b-2 hover:border-yellow-300'}`}
                >
                  Home
                </button>
                <button 
                  onClick={() => handleNavClick('academics')}
                  className={`px-4 py-2 transition-all duration-300 font-medium ${activeSection === 'academics' ? 'text-yellow-300 border-b-2 border-yellow-300' : 'hover:text-yellow-300 hover:border-b-2 hover:border-yellow-300'}`}
                >
                  Academics
                </button>
                <button 
                  onClick={() => handleNavClick('gallery')}
                  className={`px-4 py-2 transition-all duration-300 font-medium ${activeSection === 'gallery' ? 'text-yellow-300 border-b-2 border-yellow-300' : 'hover:text-yellow-300 hover:border-b-2 hover:border-yellow-300'}`}
                >
                  Gallery
                </button>
                <button 
                  onClick={() => handleNavClick('contact')}
                  className={`px-4 py-2 transition-all duration-300 font-medium ${activeSection === 'contact' ? 'text-yellow-300 border-b-2 border-yellow-300' : 'hover:text-yellow-300 hover:border-b-2 hover:border-yellow-300'}`}
                >
                  Contact
                </button>
                <a 
                  href={`tel:${schoolInfo.phone}`}
                  className="bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-blue-900 font-bold py-2 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  Call Now
                </a>
              </div>
            </div>
            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)} 
                className="p-2 hover:bg-blue-800 rounded-lg transition"
              >
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                </svg>
              </button>
            </div>
          </div>
          
          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden bg-blue-800 mt-2 rounded-lg shadow-xl p-4">
              <div className="flex flex-col space-y-3">
                <button 
                  onClick={() => { handleNavClick('home'); setIsMenuOpen(false); }}
                  className={`px-4 py-2 text-left rounded-lg transition ${activeSection === 'home' ? 'bg-blue-700 text-yellow-300' : 'hover:bg-blue-700'}`}
                >
                  Home
                </button>
                <button 
                  onClick={() => { handleNavClick('academics'); setIsMenuOpen(false); }}
                  className={`px-4 py-2 text-left rounded-lg transition ${activeSection === 'academics' ? 'bg-blue-700 text-yellow-300' : 'hover:bg-blue-700'}`}
                >
                  Academics
                </button>
                <button 
                  onClick={() => { handleNavClick('gallery'); setIsMenuOpen(false); }}
                  className={`px-4 py-2 text-left rounded-lg transition ${activeSection === 'gallery' ? 'bg-blue-700 text-yellow-300' : 'hover:bg-blue-700'}`}
                >
                  Gallery
                </button>
                <button 
                  onClick={() => { handleNavClick('contact'); setIsMenuOpen(false); }}
                  className={`px-4 py-2 text-left rounded-lg transition ${activeSection === 'contact' ? 'bg-blue-700 text-yellow-300' : 'hover:bg-blue-700'}`}
                >
                  Contact
                </button>
                <a 
                  href={`tel:${schoolInfo.phone}`}
                  className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-blue-900 font-bold py-2 px-4 rounded-lg text-center hover:from-yellow-500 hover:to-yellow-600"
                >
                  Call Now
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* --- Hero Section with Carousel --- */}
      <header className="relative h-[500px] overflow-hidden">
        <Carousel 
          autoPlay 
          infiniteLoop 
          showThumbs={false} 
          showStatus={false}
          interval={4000}
          showArrows={true}
          showIndicators={true}
          onChange={handleSlideChange}
          className="h-full"
          renderArrowPrev={(onClickHandler, hasPrev, label) =>
            hasPrev && (
              <button
                type="button"
                onClick={onClickHandler}
                title={label}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-black/30 hover:bg-black/50 text-white p-3 rounded-full backdrop-blur-sm transition-all duration-300"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            )
          }
          renderArrowNext={(onClickHandler, hasNext, label) =>
            hasNext && (
              <button
                type="button"
                onClick={onClickHandler}
                title={label}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-black/30 hover:bg-black/50 text-white p-3 rounded-full backdrop-blur-sm transition-all duration-300"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            )
          }
        >
          {carouselImages.map((image, index) => (
            <div key={index} className="relative h-[500px]">
              <img 
                src={image.url} 
                alt={image.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent"></div>
              <div className="absolute inset-0 flex items-center">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                  <div className="max-w-2xl">
                    <div className="mb-6">
                      <span className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-blue-900 font-bold px-4 py-1 rounded-full text-sm inline-block">
                        Slide {index + 1} of {carouselImages.length}
                      </span>
                    </div>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
                      {image.title}
                    </h1>
                    <p className="text-xl text-white mb-8 opacity-95 drop-shadow-md">
                      {image.description}
                    </p>
                    <div className="flex flex-wrap gap-4">
                      <button className="bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-blue-900 font-bold px-8 py-3 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
                        Virtual Tour
                      </button>
                      <button className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-blue-900 font-bold px-8 py-3 rounded-lg text-lg transition-all duration-300">
                        Learn More
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Carousel>
      </header>

      {/* --- Quick Stats Section --- */}
      <section className="py-12 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {[
              { icon: "🏫", value: "Since 1985", label: "Years of Excellence", color: "from-blue-50 to-blue-100" },
              { icon: "👨‍🎓", value: "2000+", label: "Students", color: "from-green-50 to-green-100" },
              { icon: "🏆", value: "50+", label: "Awards Won", color: "from-purple-50 to-purple-100" },
              { icon: "👨‍🏫", value: "100+", label: "Expert Faculty", color: "from-yellow-50 to-yellow-100" }
            ].map((stat, index) => (
              <div 
                key={index} 
                className={`bg-gradient-to-br ${stat.color} p-6 rounded-2xl border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}
              >
                <div className="text-center">
                  <div className="text-4xl mb-3">{stat.icon}</div>
                  <div className="text-3xl font-bold text-blue-900 mb-1">{stat.value}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Home Section --- */}
      {activeSection === 'home' && (
        <section className="py-16 bg-gradient-to-b from-gray-50 to-white" id="home">
          <div className="max-w-7xl mx-auto px-4">
            {/* Welcome Section */}
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6 relative inline-block">
                Welcome to {schoolInfo.name}
                <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full"></div>
              </h2>
              <p className="text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed mt-8">
                A premier educational institution offering comprehensive learning from Nursery to Class 12. 
                Affiliated with CBSE for classes 1-8 and WBSE for classes 9-12. We foster academic excellence, 
                character development, and holistic growth in a nurturing environment.
              </p>
            </div>

            {/* School Levels Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              {[
                { 
                  icon: "👶", 
                  title: "Pre-Primary", 
                  desc: "Nursery to Kindergarten",
                  points: ["Play-based learning", "Social & emotional development", "Creative exploration"],
                  color: "from-blue-50 to-white",
                  border: "border-blue-200"
                },
                { 
                  icon: "🧒", 
                  title: "Primary School", 
                  desc: "Class 1 to 5",
                  points: ["Foundational skills", "Interactive learning", "Extracurricular activities"],
                  color: "from-green-50 to-white",
                  border: "border-green-200"
                },
                { 
                  icon: "🧑", 
                  title: "Middle School", 
                  desc: "Class 6 to 8",
                  points: ["Subject specialization", "Critical thinking development", "Leadership opportunities"],
                  color: "from-purple-50 to-white",
                  border: "border-purple-200"
                },
                { 
                  icon: "👨‍🎓", 
                  title: "Secondary School", 
                  desc: "Class 9 to 12",
                  points: ["Board exam preparation", "Career counseling", "College readiness programs"],
                  color: "from-yellow-50 to-white",
                  border: "border-yellow-200"
                }
              ].map((level, index) => (
                <div 
                  key={index} 
                  className={`bg-gradient-to-br ${level.color} rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border ${level.border} group`}
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform duration-300 shadow-md">
                    <span className="text-3xl text-white">{level.icon}</span>
                  </div>
                  <h3 className="text-xl font-bold text-blue-900 mb-3 text-center">{level.title}</h3>
                  <p className="text-gray-700 mb-4 text-center font-medium">{level.desc}</p>
                  <ul className="space-y-2 text-gray-600">
                    {level.points.map((point, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="w-2 h-2 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full mr-2 mt-1.5 flex-shrink-0"></span>
                        <span className="text-sm">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Features Section */}
            <section className="py-12 bg-gradient-to-r from-blue-50 to-white rounded-2xl shadow-lg mb-16 border border-blue-200">
              <div className="max-w-7xl mx-auto px-4">
                <h3 className="text-2xl font-bold text-center mb-12 text-blue-900">Our Key Features</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {[
                    { icon: "🎓", title: "Expert Faculty", desc: "Qualified and experienced teachers dedicated to student success." },
                    { icon: "🔬", title: "Modern Labs", desc: "State-of-the-art science and computer laboratories." },
                    { icon: "📚", title: "Library Resources", desc: "Well-stocked library with digital learning resources." },
                    { icon: "🏟️", title: "Sports Facilities", desc: "Spacious playgrounds and indoor sports facilities." },
                    { icon: "🎨", title: "Arts & Culture", desc: "Comprehensive arts, music, and dance programs." },
                    { icon: "🚌", title: "Transport", desc: "Safe and reliable transportation facilities." }
                  ].map((feature, index) => (
                    <div key={index} className="text-center p-6">
                      <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-50 rounded-full flex items-center justify-center mx-auto mb-6 border border-blue-200">
                        <span className="text-3xl text-blue-600">{feature.icon}</span>
                      </div>
                      <h4 className="text-xl font-bold mb-3 text-blue-900">{feature.title}</h4>
                      <p className="text-gray-600">{feature.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Board Affiliations */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-center mb-8 text-blue-900">Board Affiliations</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl text-center border border-blue-200 shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className="text-5xl mb-6">📘</div>
                  <h4 className="text-2xl font-bold text-blue-900 mb-4">{schoolInfo.boards.junior}</h4>
                  <p className="text-gray-600 mb-4">Central Board of Secondary Education for primary and middle education</p>
                  <div className="inline-flex items-center bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
                    Nationally Recognized
                  </div>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-white p-8 rounded-2xl text-center border border-green-200 shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className="text-5xl mb-6">📗</div>
                  <h4 className="text-2xl font-bold text-green-900 mb-4">{schoolInfo.boards.senior}</h4>
                  <p className="text-gray-600 mb-4">West Bengal Board of Secondary Education for higher secondary education</p>
                  <div className="inline-flex items-center bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium">
                    <span className="w-2 h-2 bg-green-600 rounded-full mr-2"></span>
                    State Board Excellence
                  </div>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="bg-gradient-to-r from-blue-900 to-blue-800 rounded-2xl p-8 md:p-12 text-white shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-yellow-400/20 to-transparent rounded-full -translate-y-32 translate-x-32"></div>
              <div className="relative z-10">
                <div className="text-center mb-8">
                  <h3 className="text-2xl md:text-3xl font-bold mb-4">Join Our Vibrant Community</h3>
                  <p className="text-blue-100 max-w-2xl mx-auto">
                    Be part of an institution that values academic excellence, character building, and holistic development.
                  </p>
                </div>
                <div className="flex flex-col md:flex-row justify-center items-center gap-6">
                  <a 
                    href={`tel:${schoolInfo.phone}`}
                    className="bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-blue-900 font-bold px-8 py-3 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center"
                  >
                    <span className="mr-2">📞</span>
                    Schedule a Visit
                  </a>
                  <button className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-blue-900 font-bold px-8 py-3 rounded-lg text-lg transition-all duration-300 flex items-center">
                    <span className="mr-2">📋</span>
                    Download Brochure
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* --- Academics Section --- */}
      {activeSection === 'academics' && (
        <section className="py-16 bg-gradient-to-b from-gray-50 to-white min-h-screen" id="academics">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">ACADEMICS</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-yellow-500 mx-auto mb-4 rounded-full"></div>
              <p className="text-gray-600 text-lg">Comprehensive educational framework from Nursery to Class 12</p>
            </div>
            
            {/* Academics Navigation Grid */}
            <div className="mb-12">
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 mb-6">
                {[
                  { icon: "📚", label: "Overview", id: 'overview' },
                  { icon: "🏛️", label: "Institutes", id: 'institutes' },
                  { icon: "🎓", label: "Programs", id: 'programs' },
                  { icon: "📅", label: "Calendar", id: 'calendar' },
                  { icon: "🎉", label: "Holidays", id: 'holidays' }
                ].map((tab) => (
                  <button 
                    key={tab.id}
                    onClick={() => setActiveAcademicsTab(tab.id)}
                    className={`p-4 rounded-xl flex flex-col items-center justify-center transition-all duration-300 ${
                      activeAcademicsTab === tab.id 
                      ? 'bg-gradient-to-br from-blue-600 to-blue-700 text-white shadow-xl transform scale-105' 
                      : 'bg-white text-blue-900 border border-gray-200 hover:border-blue-300 hover:shadow-lg'
                    }`}
                  >
                    <div className="text-2xl mb-2">{tab.icon}</div>
                    <span className="font-semibold text-center text-xs md:text-sm">{tab.label}</span>
                  </button>
                ))}
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { icon: "👨‍🏫", label: "Teaching", id: 'teaching' },
                  { icon: "📊", label: "Evaluation", id: 'evaluation' },
                  { icon: "🤝", label: "Bodies", id: 'bodies' },
                  { icon: "🌟", label: "Practice", id: 'practice' }
                ].map((tab) => (
                  <button 
                    key={tab.id}
                    onClick={() => setActiveAcademicsTab(tab.id)}
                    className={`p-4 rounded-xl flex flex-col items-center justify-center transition-all duration-300 ${
                      activeAcademicsTab === tab.id 
                      ? 'bg-gradient-to-br from-blue-600 to-blue-700 text-white shadow-xl transform scale-105' 
                      : 'bg-white text-blue-900 border border-gray-200 hover:border-blue-300 hover:shadow-lg'
                    }`}
                  >
                    <div className="text-2xl mb-2">{tab.icon}</div>
                    <span className="font-semibold text-center text-xs md:text-sm">{tab.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content Area */}
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-200">
              {/* Academics Overview Content */}
              {activeAcademicsTab === 'overview' && (
                <div className="space-y-8">
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-blue-900 mb-4">Academics Overview</h3>
                    <p className="text-gray-600">Comprehensive educational framework from Nursery to Class 12</p>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h4 className="font-bold text-lg mb-4 text-blue-800">Our Academic Philosophy</h4>
                      <p className="text-gray-700 mb-4 leading-relaxed">
                        At {schoolInfo.name}, we believe in providing a balanced education that nurtures intellectual, 
                        social, emotional, and physical development. Our curriculum is designed to challenge students 
                        while providing support for individual growth.
                      </p>
                      <div className="bg-gradient-to-br from-blue-50 to-white p-5 rounded-lg mb-4 border border-blue-200">
                        <h5 className="font-bold text-blue-800 mb-3 text-lg">Board Affiliations:</h5>
                        <ul className="space-y-2">
                          <li className="flex items-center">
                            <span className="w-6 h-6 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center mr-3">
                              <span className="text-white text-sm">✓</span>
                            </span>
                            <div>
                              <strong className="text-blue-900">CBSE:</strong> Classes 1-8
                              <p className="text-gray-600 text-sm">Nationally recognized curriculum</p>
                            </div>
                          </li>
                          <li className="flex items-center">
                            <span className="w-6 h-6 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mr-3">
                              <span className="text-white text-sm">✓</span>
                            </span>
                            <div>
                              <strong className="text-green-900">WBSE:</strong> Classes 9-12
                              <p className="text-gray-600 text-sm">State board excellence</p>
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-bold text-lg mb-4 text-blue-800">Key Statistics</h4>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center p-4 bg-gradient-to-r from-blue-50 to-white rounded-lg border border-blue-200">
                          <span>Student-Teacher Ratio</span>
                          <span className="font-bold text-blue-800 text-xl">15:1</span>
                        </div>
                        <div className="flex justify-between items-center p-4 bg-gradient-to-r from-green-50 to-white rounded-lg border border-green-200">
                          <span>Average Class Size</span>
                          <span className="font-bold text-green-800 text-xl">30 students</span>
                        </div>
                        <div className="flex justify-between items-center p-4 bg-gradient-to-r from-purple-50 to-white rounded-lg border border-purple-200">
                          <span>Subjects Offered</span>
                          <span className="font-bold text-purple-800 text-xl">25+</span>
                        </div>
                        <div className="flex justify-between items-center p-4 bg-gradient-to-r from-yellow-50 to-white rounded-lg border border-yellow-200">
                          <span>Academic Success Rate</span>
                          <span className="font-bold text-yellow-800 text-xl">98%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Institutes Content */}
              {activeAcademicsTab === 'institutes' && (
                <div className="space-y-8">
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-blue-900 mb-4">Institutes & Departments</h3>
                    <p className="text-gray-600">Specialized institutes for comprehensive education</p>
                  </div>
                  
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl border border-blue-200 text-center hover:shadow-xl transition-shadow duration-300">
                      <div className="text-5xl mb-4 text-blue-600">👶</div>
                      <h4 className="font-bold text-lg mb-3 text-blue-800">Early Childhood Institute</h4>
                      <p className="text-gray-600 mb-4">Nursery to Kindergarten</p>
                      <ul className="space-y-2 text-gray-700 text-left">
                        <li className="flex items-center">
                          <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                          Montessori Method
                        </li>
                        <li className="flex items-center">
                          <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                          Sensory Development
                        </li>
                        <li className="flex items-center">
                          <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                          Language Foundation
                        </li>
                      </ul>
                    </div>
                    
                    <div className="bg-gradient-to-br from-green-50 to-white p-6 rounded-xl border border-green-200 text-center hover:shadow-xl transition-shadow duration-300">
                      <div className="text-5xl mb-4 text-green-600">🧒</div>
                      <h4 className="font-bold text-lg mb-3 text-green-800">Primary Education Institute</h4>
                      <p className="text-gray-600 mb-4">Class 1 to 5 (CBSE)</p>
                      <ul className="space-y-2 text-gray-700 text-left">
                        <li className="flex items-center">
                          <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                          Foundational Skills
                        </li>
                        <li className="flex items-center">
                          <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                          Creative Arts
                        </li>
                        <li className="flex items-center">
                          <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                          Physical Education
                        </li>
                      </ul>
                    </div>
                    
                    <div className="bg-gradient-to-br from-purple-50 to-white p-6 rounded-xl border border-purple-200 text-center hover:shadow-xl transition-shadow duration-300">
                      <div className="text-5xl mb-4 text-purple-600">👨‍🎓</div>
                      <h4 className="font-bold text-lg mb-3 text-purple-800">Secondary & Senior Institute</h4>
                      <p className="text-gray-600 mb-4">Class 6 to 12</p>
                      <ul className="space-y-2 text-gray-700 text-left">
                        <li className="flex items-center">
                          <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                          CBSE (6-8)
                        </li>
                        <li className="flex items-center">
                          <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                          WBSE (9-12)
                        </li>
                        <li className="flex items-center">
                          <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                          Stream-wise Specialization
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* Programs Content */}
              {activeAcademicsTab === 'programs' && (
                <div className="space-y-8">
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-blue-900 mb-4">Programs & Courses</h3>
                    <p className="text-gray-600">Comprehensive curriculum designed for all levels</p>
                  </div>
                  
                  <div className="overflow-x-auto rounded-xl border border-gray-200">
                    <table className="w-full min-w-full">
                      <thead>
                        <tr className="bg-gradient-to-r from-blue-50 to-blue-100">
                          <th className="text-left p-4 text-blue-900 font-bold">Level</th>
                          <th className="text-left p-4 text-blue-900 font-bold">Board</th>
                          <th className="text-left p-4 text-blue-900 font-bold">Core Subjects</th>
                          <th className="text-left p-4 text-blue-900 font-bold">Electives</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        <tr className="hover:bg-blue-50 transition-colors duration-200">
                          <td className="p-4 font-bold text-blue-900">Pre-Primary</td>
                          <td className="p-4">-</td>
                          <td className="p-4">Language, Math, EVS</td>
                          <td className="p-4">Music, Dance, Art</td>
                        </tr>
                        <tr className="hover:bg-green-50 transition-colors duration-200">
                          <td className="p-4 font-bold text-green-900">Primary (1-5)</td>
                          <td className="p-4">CBSE</td>
                          <td className="p-4">English, Math, Science, Social</td>
                          <td className="p-4">Computer, Second Language</td>
                        </tr>
                        <tr className="hover:bg-purple-50 transition-colors duration-200">
                          <td className="p-4 font-bold text-purple-900">Middle (6-8)</td>
                          <td className="p-4">CBSE</td>
                          <td className="p-4">Physics, Chemistry, Biology, Math</td>
                          <td className="p-4">Computer Science, Arts, Sanskrit</td>
                        </tr>
                        <tr className="hover:bg-yellow-50 transition-colors duration-200">
                          <td className="p-4 font-bold text-yellow-900">Secondary (9-12)</td>
                          <td className="p-4">WBSE</td>
                          <td className="p-4">Stream-specific subjects</td>
                          <td className="p-4">5+ elective options</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* You can continue with other tabs similarly... */}
              {/* For brevity, I'll show one more example */}
              
              {activeAcademicsTab === 'calendar' && (
                <div className="space-y-8">
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-blue-900 mb-4">Academic Calendar 2024-25</h3>
                    <p className="text-gray-600">Important dates and events for the academic year</p>
                  </div>
                  
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl border border-blue-200">
                      <h4 className="font-bold text-lg mb-4 text-blue-800">Term 1 (April - September)</h4>
                      <ul className="space-y-3">
                        <li className="flex justify-between items-center p-2 hover:bg-blue-100 rounded transition">
                          <span>Session Begins</span>
                          <span className="font-bold text-blue-900 bg-blue-100 px-3 py-1 rounded-full text-sm">April 1</span>
                        </li>
                        <li className="flex justify-between items-center p-2 hover:bg-blue-100 rounded transition">
                          <span>Summer Break</span>
                          <span className="font-bold text-blue-900 bg-blue-100 px-3 py-1 rounded-full text-sm">May 15 - June 15</span>
                        </li>
                        <li className="flex justify-between items-center p-2 hover:bg-blue-100 rounded transition">
                          <span>Half-yearly Exams</span>
                          <span className="font-bold text-blue-900 bg-blue-100 px-3 py-1 rounded-full text-sm">September 1-15</span>
                        </li>
                      </ul>
                    </div>
                    
                    <div className="bg-gradient-to-br from-green-50 to-white p-6 rounded-xl border border-green-200">
                      <h4 className="font-bold text-lg mb-4 text-green-800">Term 2 (October - March)</h4>
                      <ul className="space-y-3">
                        <li className="flex justify-between items-center p-2 hover:bg-green-100 rounded transition">
                          <span>Term 2 Begins</span>
                          <span className="font-bold text-green-900 bg-green-100 px-3 py-1 rounded-full text-sm">October 1</span>
                        </li>
                        <li className="flex justify-between items-center p-2 hover:bg-green-100 rounded transition">
                          <span>Winter Break</span>
                          <span className="font-bold text-green-900 bg-green-100 px-3 py-1 rounded-full text-sm">Dec 24 - Jan 1</span>
                        </li>
                        <li className="flex justify-between items-center p-2 hover:bg-green-100 rounded transition">
                          <span>Annual Exams</span>
                          <span className="font-bold text-green-900 bg-green-100 px-3 py-1 rounded-full text-sm">March 1-20</span>
                        </li>
                      </ul>
                    </div>
                    
                    <div className="bg-gradient-to-br from-yellow-50 to-white p-6 rounded-xl border border-yellow-200">
                      <h4 className="font-bold text-lg mb-4 text-yellow-800">Important Events</h4>
                      <ul className="space-y-3">
                        <li className="flex justify-between items-center p-2 hover:bg-yellow-100 rounded transition">
                          <span>Annual Day</span>
                          <span className="font-bold text-yellow-900 bg-yellow-100 px-3 py-1 rounded-full text-sm">November 15</span>
                        </li>
                        <li className="flex justify-between items-center p-2 hover:bg-yellow-100 rounded transition">
                          <span>Sports Day</span>
                          <span className="font-bold text-yellow-900 bg-yellow-100 px-3 py-1 rounded-full text-sm">December 10</span>
                        </li>
                        <li className="flex justify-between items-center p-2 hover:bg-yellow-100 rounded transition">
                          <span>Science Fair</span>
                          <span className="font-bold text-yellow-900 bg-yellow-100 px-3 py-1 rounded-full text-sm">January 25</span>
                        </li>
                        <li className="flex justify-between items-center p-2 hover:bg-yellow-100 rounded transition">
                          <span>Result Declaration</span>
                          <span className="font-bold text-yellow-900 bg-yellow-100 px-3 py-1 rounded-full text-sm">April 5</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Add other tab contents here... */}
              {activeAcademicsTab !== 'overview' && activeAcademicsTab !== 'institutes' && 
               activeAcademicsTab !== 'programs' && activeAcademicsTab !== 'calendar' && (
                <div className="text-center py-12">
                  <div className="text-5xl mb-6">📚</div>
                  <h3 className="text-2xl font-bold text-blue-900 mb-4">Content Coming Soon</h3>
                  <p className="text-gray-600">This section is under development. Please check back later.</p>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* --- Gallery Section --- */}
      {activeSection === 'gallery' && (
        <section className="py-16 bg-gradient-to-b from-gray-50 to-white min-h-screen" id="gallery">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">SCHOOL GALLERY</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-yellow-500 mx-auto mb-4 rounded-full"></div>
              <p className="text-gray-600 text-lg">Capturing memories and moments from school life</p>
            </div>
            
            {/* Gallery Tabs Navigation */}
            <div className="mb-12">
              <div className="flex flex-wrap justify-center gap-3 mb-8">
                {[
                  { icon: "🏆", label: "Sports", id: 'sports' },
                  { icon: "🎉", label: "Events", id: 'events' },
                  { icon: "📚", label: "Class Activities", id: 'class' },
                  { icon: "🧒", label: "Kids Activities", id: 'kids' }
                ].map((tab) => (
                  <button 
                    key={tab.id}
                    onClick={() => setActiveGalleryTab(tab.id)}
                    className={`px-6 py-3 rounded-lg font-bold transition-all duration-300 flex items-center gap-2 ${
                      activeGalleryTab === tab.id 
                      ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg' 
                      : 'bg-white text-blue-900 border border-gray-200 hover:border-blue-300 hover:shadow-md'
                    }`}
                  >
                    <span>{tab.icon}</span>
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Gallery Content */}
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-200">
              <div className="mb-8 text-center">
                <h3 className="text-2xl font-bold text-blue-900 mb-2">
                  {activeGalleryTab === 'sports' && 'Sports Gallery'}
                  {activeGalleryTab === 'events' && 'School Events'}
                  {activeGalleryTab === 'class' && 'Class Activities'}
                  {activeGalleryTab === 'kids' && 'Kids Activities'}
                </h3>
                <p className="text-gray-600">
                  {activeGalleryTab === 'sports' && 'Action-packed moments from our sports events'}
                  {activeGalleryTab === 'events' && 'Celebrations and cultural events'}
                  {activeGalleryTab === 'class' && 'Learning activities in classrooms'}
                  {activeGalleryTab === 'kids' && 'Fun activities for our youngest learners'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {galleryImages[activeGalleryTab]?.map((image, index) => (
                  <div 
                    key={index} 
                    className="overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200 group"
                  >
                    <div className="relative h-64 overflow-hidden">
                      <img 
                        src={image.url} 
                        alt={image.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    <div className="p-4">
                      <p className="font-bold text-gray-800 mb-1">{image.title}</p>
                      <p className="text-sm text-gray-600">{image.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* --- Contact Section --- */}
      {activeSection === 'contact' && (
        <section className="py-16 bg-gradient-to-b from-gray-50 to-white min-h-screen" id="contact">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">CONTACT US</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-yellow-500 mx-auto mb-4 rounded-full"></div>
              <p className="text-gray-600 text-lg">Get in touch with {schoolInfo.name}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Contact Information */}
              <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-200">
                <h3 className="text-2xl font-bold text-blue-900 mb-6">School Information</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start bg-gradient-to-r from-blue-50 to-white p-4 rounded-lg border border-blue-200">
                    <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-3 rounded-lg mr-4">
                      <span className="text-2xl text-white">🏫</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-blue-800 mb-1">School Name</h4>
                      <p className="text-gray-700">{schoolInfo.fullName}</p>
                    </div>
                  </div>

                  <div className="flex items-start bg-gradient-to-r from-green-50 to-white p-4 rounded-lg border border-green-200">
                    <div className="bg-gradient-to-br from-green-500 to-green-600 p-3 rounded-lg mr-4">
                      <span className="text-2xl text-white">📍</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-green-800 mb-1">Address</h4>
                      <p className="text-gray-700">{schoolInfo.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start bg-gradient-to-r from-red-50 to-white p-4 rounded-lg border border-red-200">
                    <div className="bg-gradient-to-br from-red-500 to-red-600 p-3 rounded-lg mr-4">
                      <span className="text-2xl text-white">📞</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-red-800 mb-1">Phone Number</h4>
                      <a 
                        href={`tel:${schoolInfo.phone}`}
                        className="text-gray-700 hover:text-blue-600 font-bold text-lg block mb-2"
                      >
                        {schoolInfo.phone}
                      </a>
                      <div className="mt-2">
                        <a 
                          href={`tel:${schoolInfo.phone}`}
                          className="bg-gradient-to-r from-red-500 to-red-600 text-white px-6 py-2 rounded-lg font-bold hover:from-red-600 hover:to-red-700 inline-block transition-all duration-300"
                        >
                          Call Now
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start bg-gradient-to-r from-purple-50 to-white p-4 rounded-lg border border-purple-200">
                    <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-3 rounded-lg mr-4">
                      <span className="text-2xl text-white">📱</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-purple-800 mb-1">Social Media</h4>
                      <p className="text-gray-700 mb-2">Follow us on Instagram:</p>
                      <a 
                        href={`https://instagram.com/${schoolInfo.instagram}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-lg font-bold hover:opacity-90 inline-flex items-center transition-all duration-300"
                      >
                        <span className="mr-2">📸</span>
                        @{schoolInfo.instagram}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Google Map and Contact Form */}
              <div className="space-y-8">
                {/* Google Map */}
                <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                  <h3 className="text-2xl font-bold text-blue-900 mb-4">Find Us on Google Maps</h3>
                  <div className="h-64 md:h-80 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg overflow-hidden border border-gray-300">
                    <iframe 
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3646.234567890123!2d87.927865!3d24.123456!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39fafb1234567890%3A0xabcdef123456789!2sSOFIA%20MEMORIAL%20SCHOOL!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Google Maps Location"
                      className="rounded-lg"
                    ></iframe>
                  </div>
                  <div className="mt-4 text-center">
                    <a 
                      href="https://maps.google.com/?q=SOFIA+MEMORIAL+SCHOOL+H.S,+Khairakandi,+Beniagram,+Farakka,+742212"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-lg font-bold hover:from-blue-700 hover:to-blue-800 inline-flex items-center transition-all duration-300"
                    >
                      <span className="mr-2">🗺️</span>
                      Open in Google Maps
                    </a>
                  </div>
                </div>

                {/* Quick Contact Form */}
                <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                  <h3 className="text-2xl font-bold text-blue-900 mb-4">Send Us a Message</h3>
                  <form className="space-y-4">
                    <div>
                      <label className="block text-gray-700 mb-2 font-medium">Name</label>
                      <input 
                        type="text" 
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                        placeholder="Your Name"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 mb-2 font-medium">Phone Number</label>
                      <input 
                        type="tel" 
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                        placeholder="Your Phone Number"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 mb-2 font-medium">Message</label>
                      <textarea 
                        rows="4"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                        placeholder="Your Message"
                      ></textarea>
                    </div>
                    <button 
                      type="submit"
                      className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg font-bold hover:from-blue-700 hover:to-blue-800 transition-all duration-300"
                    >
                      Send Message
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* --- News & Announcements --- */}
      <section className="py-16 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-blue-900">Latest Announcements</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-lg shadow-lg border border-blue-200 hover:shadow-xl transition-shadow duration-300 group">
              <div className="flex items-center space-x-4">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-4 rounded-lg text-center h-fit min-w-16 group-hover:scale-105 transition-transform duration-300">
                  <span className="block font-bold text-xl">25</span>
                  <span className="text-sm">OCT</span>
                </div>
                <div>
                  <h4 className="font-bold text-lg text-blue-900 mb-2">Annual Science Fair 2024</h4>
                  <p className="text-gray-600">Join us for a display of innovation from our senior students.</p>
                  <button className="mt-3 text-blue-600 hover:text-blue-800 font-medium text-sm flex items-center">
                    Read More
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-white p-6 rounded-lg shadow-lg border border-green-200 hover:shadow-xl transition-shadow duration-300 group">
              <div className="flex items-center space-x-4">
                <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-4 rounded-lg text-center h-fit min-w-16 group-hover:scale-105 transition-transform duration-300">
                  <span className="block font-bold text-xl">02</span>
                  <span className="text-sm">NOV</span>
                </div>
                <div>
                  <h4 className="font-bold text-lg text-green-900 mb-2">Parent-Teacher Meeting</h4>
                  <p className="text-gray-600">Quarterly progress review for all grades in the main auditorium.</p>
                  <button className="mt-3 text-green-600 hover:text-green-800 font-medium text-sm flex items-center">
                    Read More
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4 text-yellow-300">Contact Us</h3>
            <p className="mb-3 flex items-center">
              <span className="mr-3 text-yellow-300">🏫</span>
              {schoolInfo.fullName}
            </p>
            <p className="mb-3 flex items-center">
              <span className="mr-3 text-yellow-300">📍</span>
              {schoolInfo.address}
            </p>
            <a 
              href={`tel:${schoolInfo.phone}`}
              className="hover:text-yellow-300 block mb-3 flex items-center transition-colors duration-300"
            >
              <span className="mr-3 text-yellow-300">📞</span>
              {schoolInfo.phone}
            </a>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4 text-yellow-300">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <button 
                  onClick={() => handleNavClick('home')} 
                  className="hover:text-yellow-300 cursor-pointer flex items-center transition-colors duration-300"
                >
                  <span className="mr-2">🏠</span>
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick('academics')} 
                  className="hover:text-yellow-300 cursor-pointer flex items-center transition-colors duration-300"
                >
                  <span className="mr-2">📚</span>
                  Academics
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick('gallery')} 
                  className="hover:text-yellow-300 cursor-pointer flex items-center transition-colors duration-300"
                >
                  <span className="mr-2">🖼️</span>
                  Gallery
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick('contact')} 
                  className="hover:text-yellow-300 cursor-pointer flex items-center transition-colors duration-300"
                >
                  <span className="mr-2">📞</span>
                  Contact
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4 text-yellow-300">Connect With Us</h3>
            <div className="mb-6">
              <a 
                href={`https://instagram.com/${schoolInfo.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-gradient-to-r from-yellow-400 to-yellow-500 text-blue-900 px-6 py-2 rounded-lg font-bold hover:from-yellow-500 hover:to-yellow-600 transition-all duration-300"
              >
                <span className="mr-2">📸</span>
                Follow on Instagram
              </a>
            </div>
            <div>
              <h4 className="font-bold mb-3 text-yellow-300">Newsletter</h4>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Your email address" 
                  className="p-3 rounded-l text-gray-900 w-full outline-none focus:ring-2 focus:ring-yellow-400" 
                />
                <button className="bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-blue-900 p-3 rounded-r font-bold transition-all duration-300">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-blue-700 text-center">
          <p className="mb-2">© 2025 {schoolInfo.name}. All rights reserved.</p>
          <p className="text-sm text-blue-300">CBSE Affiliation: Classes 1-8 | WBSE Affiliation: Classes 9-12</p>
        </div>
      </footer>
    </div>
  );
};

export default App;