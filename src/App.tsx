import React from 'react';
import BookingModal from './components/BookingModal';
import { Heart, Home, Stethoscope, Shield, Clock, Users, ChevronRight, Phone, Mail, MapPin, Activity, TestTube, UserCheck, Dumbbell } from 'lucide-react';
import logo from './assets/logo.jpg';

function App() {
  const [isBookingModalOpen, setIsBookingModalOpen] = React.useState(false);

  const services = [
    {
      icon: <Stethoscope className="w-8 h-8" />,
      title: "General Checkups",
      description: "Comprehensive health assessments and routine medical examinations in the comfort of your home.",
      features: ["Vital signs monitoring", "Physical examination", "Health screening", "Medical consultation"]
    },
    {
      icon: <Dumbbell className="w-8 h-8" />,
      title: "Physiotherapy",
      description: "Professional rehabilitation and physical therapy services delivered by certified physiotherapists.",
      features: ["Injury rehabilitation", "Pain management", "Mobility improvement", "Exercise programs"]
    },
    {
      icon: <UserCheck className="w-8 h-8" />,
      title: "Home Nursing",
      description: "Skilled nursing care including medication management, wound care, and post-operative support.",
      features: ["24/7 nursing care", "Medication administration", "Wound care", "Patient monitoring"]
    },
    {
      icon: <TestTube className="w-8 h-8" />,
      title: "Lab Tests",
      description: "Complete diagnostic testing services with sample collection at your doorstep.",
      features: ["Blood tests", "Urine analysis", "Sample collection", "Fast results"]
    },
    {
      icon: <Activity className="w-8 h-8" />,
      title: "Chronic Care",
      description: "Ongoing management and monitoring for chronic conditions like diabetes, hypertension, and more.",
      features: ["Disease management", "Regular monitoring", "Lifestyle guidance", "Treatment compliance"]
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Elderly Care",
      description: "Specialized healthcare services designed for senior citizens with compassionate, professional care.",
      features: ["Geriatric care", "Companionship", "Daily living assistance", "Health monitoring"]
    }
  ];

  const howItWorks = [
    {
      step: "1",
      title: "Book Online",
      description: "Schedule your appointment through our easy-to-use platform or call our support team."
    },
    {
      step: "2",
      title: "Professional Visit",
      description: "Our certified healthcare professionals arrive at your doorstep at the scheduled time."
    },
    {
      step: "3",
      title: "Quality Care",
      description: "Receive top-notch medical care in the comfort and safety of your own home."
    },
    {
      step: "4",
      title: "Follow-up",
      description: "Get detailed reports and follow-up care recommendations for your continued health."
    }
  ];

  const benefits = [
    {
      icon: <Home className="w-6 h-6" />,
      title: "Comfort of Home",
      description: "Receive professional medical care without leaving your home"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Flexible Scheduling",
      description: "Book appointments that fit your schedule, including evenings and weekends"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Certified Professionals",
      description: "All our healthcare providers are licensed and experienced professionals"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Personalized Care",
      description: "One-on-one attention tailored to your specific health needs"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <img src={logo} alt="Seravita Logo" className="w-10 h-10 rounded-lg" />
              <span className="text-2xl font-bold text-gray-900">Seravita</span>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#services" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">Services</a>
              <a href="#how-it-works" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">How It Works</a>
              <a href="#about" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">About</a>
              <a href="#contact" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">Contact</a>
            </nav>
            <button 
              onClick={() => setIsBookingModalOpen(true)}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Book Now
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-emerald-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Professional Healthcare
              <span className="block text-blue-600">At Your Doorstep</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Experience premium medical services in the comfort of your home. From routine checkups to specialized care, 
              our certified healthcare professionals bring quality treatment directly to you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => setIsBookingModalOpen(true)}
                className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-all duration-300 font-semibold text-lg hover:shadow-lg hover:transform hover:scale-105"
              >
                Schedule Appointment
              </button>
              <button className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg hover:bg-blue-600 hover:text-white transition-all duration-300 font-semibold text-lg">
                Learn More
              </button>
            </div>
            <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-gray-500">
              <div className="flex items-center space-x-2">
                <Shield className="w-5 h-5 text-emerald-600" />
                <span>Licensed Professionals</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-emerald-600" />
                <span>24/7 Available</span>
              </div>
              <div className="flex items-center space-x-2">
                <Heart className="w-5 h-5 text-emerald-600" />
                <span>Personalized Care</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Medical Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive healthcare services delivered by experienced professionals in the safety and comfort of your home.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:transform hover:scale-105">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 text-blue-600">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-600">
                      <ChevronRight className="w-4 h-4 text-emerald-600 mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How Seravita Works</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Getting professional healthcare at home is simple and straightforward with our streamlined process.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mb-6 mx-auto hover:bg-blue-700 transition-colors">
                  {step.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Why Choose Seravita?</h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                We're revolutionizing healthcare delivery by bringing professional medical services directly to your home. 
                Our mission is to make quality healthcare accessible, convenient, and personalized for everyone.
              </p>
              <div className="space-y-6">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-600 flex-shrink-0">
                      {benefit.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                      <p className="text-gray-600">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-600 to-emerald-600 rounded-3xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">Ready to Get Started?</h3>
              <p className="text-blue-100 mb-8 leading-relaxed">
                Join thousands of satisfied patients who have chosen Seravita for their healthcare needs. 
                Experience the convenience of professional medical care at home.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-emerald-300 rounded-full"></div>
                  <span className="text-blue-100">Over 10,000+ successful home visits</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-emerald-300 rounded-full"></div>
                  <span className="text-blue-100">98% patient satisfaction rate</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-emerald-300 rounded-full"></div>
                  <span className="text-blue-100">Available 24/7 for emergencies</span>
                </div>
              </div>
              <button 
                onClick={() => setIsBookingModalOpen(true)}
                className="mt-8 bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors w-full"
              >
                Book Your First Visit
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Get In Touch</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ready to experience healthcare at home? Contact us today to schedule your appointment or learn more about our services.
            </p>
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Phone className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Call Us</h3>
              <p className="text-gray-600 mb-4">Available 24/7 for appointments and emergencies</p>
              <p className="text-2xl font-bold text-blue-600">1-800-SERAVITA</p>
              <p className="text-gray-500">(1-800-737-2848)</p>
            </div>
            <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Mail className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Email Us</h3>
              <p className="text-gray-600 mb-4">Send us your questions or feedback</p>
              <p className="text-lg font-semibold text-emerald-600">info@seravita.com</p>
              <p className="text-gray-500">We'll respond within 24 hours</p>
            </div>
            <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <MapPin className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Service Areas</h3>
              <p className="text-gray-600 mb-4">Currently serving major metropolitan areas</p>
              <p className="text-lg font-semibold text-purple-600">Check Availability</p>
              <p className="text-gray-500">Expanding to new cities monthly</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="col-span-2">
              <div className="flex items-center space-x-2 mb-6">
                <img src={logo} alt="Seravita Logo" className="w-10 h-10 rounded-lg" />
                <span className="text-2xl font-bold">Seravita</span>
              </div>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Bringing professional healthcare services to your doorstep. Quality medical care in the comfort and safety of your own home.
              </p>
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer">
                  <Heart className="w-5 h-5" />
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-6">Services</h3>
              <ul className="space-y-3 text-gray-400">
                <li className="hover:text-white transition-colors cursor-pointer">General Checkups</li>
                <li className="hover:text-white transition-colors cursor-pointer">Physiotherapy</li>
                <li className="hover:text-white transition-colors cursor-pointer">Home Nursing</li>
                <li className="hover:text-white transition-colors cursor-pointer">Lab Tests</li>
                <li className="hover:text-white transition-colors cursor-pointer">Chronic Care</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-6">Company</h3>
              <ul className="space-y-3 text-gray-400">
                <li className="hover:text-white transition-colors cursor-pointer">About Us</li>
                <li className="hover:text-white transition-colors cursor-pointer">Careers</li>
                <li className="hover:text-white transition-colors cursor-pointer">Privacy Policy</li>
                <li className="hover:text-white transition-colors cursor-pointer">Terms of Service</li>
                <li className="hover:text-white transition-colors cursor-pointer">Contact</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center">
            <p className="text-gray-400">© 2025 Seravita. All rights reserved. | Licensed Healthcare Provider</p>
          </div>
        </div>
      </footer>

      {/* Booking Modal */}
      <BookingModal 
        isOpen={isBookingModalOpen} 
        onClose={() => setIsBookingModalOpen(false)} 
      />
    </div>
  );
}

export default App;