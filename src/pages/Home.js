import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Database, Shield, Zap, Clock, CheckCircle, Star } from 'lucide-react';
const Home = () => {
  const features = [{
    icon: Database,
    title: "Multi-Cloud Support",
    description: "Deploy across AWS, Azure, Google Cloud, and hybrid environments with seamless integration."
  }, {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-level encryption, compliance certifications, and advanced access controls."
  }, {
    icon: Zap,
    title: "High Performance",
    description: "Optimized for speed with automatic scaling and intelligent caching mechanisms."
  }, {
    icon: Clock,
    title: "24/7 Monitoring",
    description: "Continuous monitoring with proactive alerts and automated backup systems."
  }];
  const stats = [{
    number: "10,000+",
    label: "Active Users"
  }, {
    number: "99.9%",
    label: "Uptime SLA"
  }, {
    number: "50+",
    label: "Countries Served"
  }, {
    number: "24/7",
    label: "Expert Support"
  }];
  const testimonials = [{
    name: "Sarah Johnson",
    company: "TechCorp Inc.",
    role: "CTO",
    content: "DB4Cloud transformed our database infrastructure. The migration was seamless and the performance improvements are remarkable.",
    rating: 5
  }, {
    name: "Michael Chen",
    company: "DataFlow Solutions",
    role: "Lead Developer",
    content: "Outstanding support and reliability. Our applications run faster and more efficiently than ever before.",
    rating: 5
  }, {
    name: "Emily Davis",
    company: "CloudNext",
    role: "DevOps Manager",
    content: "The best cloud database service we've used. Excellent performance, security, and customer support.",
    rating: 5
  }];
  return /*#__PURE__*/React.createElement("div", {
    className: "min-h-screen"
  }, /*#__PURE__*/React.createElement("section", {
    className: "relative bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20"
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-center"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight"
  }, "Powerful Cloud Database", /*#__PURE__*/React.createElement("span", {
    className: "block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600"
  }, "Solutions for Modern Apps")), /*#__PURE__*/React.createElement("p", {
    className: "text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed"
  }, "Scale your applications with confidence using our enterprise-grade cloud database services. Secure, fast, and reliable infrastructure trusted by thousands of businesses worldwide."), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col sm:flex-row gap-4 justify-center"
  }, /*#__PURE__*/React.createElement(Link, {
    to: "/get-started",
    className: "bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center justify-center"
  }, "Start Free Trial", /*#__PURE__*/React.createElement(ArrowRight, {
    className: "ml-2 h-5 w-5"
  })), /*#__PURE__*/React.createElement(Link, {
    to: "/services",
    className: "border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-600 hover:text-white transition-colors"
  }, "Learn More"))))), /*#__PURE__*/React.createElement("section", {
    className: "py-16 bg-white"
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 md:grid-cols-4 gap-8"
  }, stats.map((stat, index) => /*#__PURE__*/React.createElement("div", {
    key: index,
    className: "text-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-4xl font-bold text-blue-600 mb-2"
  }, stat.number), /*#__PURE__*/React.createElement("div", {
    className: "text-gray-600 font-medium"
  }, stat.label)))))), /*#__PURE__*/React.createElement("section", {
    className: "py-20 bg-gray-50"
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-center mb-16"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "text-3xl md:text-4xl font-bold text-gray-900 mb-4"
  }, "Why Choose DB4Cloud?"), /*#__PURE__*/React.createElement("p", {
    className: "text-xl text-gray-600 max-w-3xl mx-auto"
  }, "Built for performance, security, and scalability with features that modern businesses need.")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
  }, features.map((feature, index) => /*#__PURE__*/React.createElement("div", {
    key: index,
    className: "bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6"
  }, /*#__PURE__*/React.createElement(feature.icon, {
    className: "h-6 w-6 text-blue-600"
  })), /*#__PURE__*/React.createElement("h3", {
    className: "text-xl font-semibold text-gray-900 mb-4"
  }, feature.title), /*#__PURE__*/React.createElement("p", {
    className: "text-gray-600 leading-relaxed"
  }, feature.description)))))), /*#__PURE__*/React.createElement("section", {
    className: "py-20 bg-white"
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-center mb-16"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "text-3xl md:text-4xl font-bold text-gray-900 mb-4"
  }, "Our Services"), /*#__PURE__*/React.createElement("p", {
    className: "text-xl text-gray-600 max-w-3xl mx-auto"
  }, "Comprehensive database solutions tailored to your business needs.")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-3 gap-8"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-xl"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-2xl font-semibold text-gray-900 mb-4"
  }, "Cloud Migration"), /*#__PURE__*/React.createElement("p", {
    className: "text-gray-700 mb-6"
  }, "Seamlessly migrate your existing databases to the cloud with zero downtime and optimized performance."), /*#__PURE__*/React.createElement("ul", {
    className: "space-y-2 mb-6"
  }, /*#__PURE__*/React.createElement("li", {
    className: "flex items-center text-gray-700"
  }, /*#__PURE__*/React.createElement(CheckCircle, {
    className: "h-4 w-4 text-green-500 mr-2"
  }), "Zero-downtime migration"), /*#__PURE__*/React.createElement("li", {
    className: "flex items-center text-gray-700"
  }, /*#__PURE__*/React.createElement(CheckCircle, {
    className: "h-4 w-4 text-green-500 mr-2"
  }), "Data integrity assurance"), /*#__PURE__*/React.createElement("li", {
    className: "flex items-center text-gray-700"
  }, /*#__PURE__*/React.createElement(CheckCircle, {
    className: "h-4 w-4 text-green-500 mr-2"
  }), "Performance optimization")), /*#__PURE__*/React.createElement(Link, {
    to: "/services",
    className: "text-blue-600 font-semibold hover:text-blue-800 inline-flex items-center"
  }, "Learn More ", /*#__PURE__*/React.createElement(ArrowRight, {
    className: "ml-1 h-4 w-4"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-xl"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-2xl font-semibold text-gray-900 mb-4"
  }, "Database Management"), /*#__PURE__*/React.createElement("p", {
    className: "text-gray-700 mb-6"
  }, "Complete database administration services with automated backups, monitoring, and maintenance."), /*#__PURE__*/React.createElement("ul", {
    className: "space-y-2 mb-6"
  }, /*#__PURE__*/React.createElement("li", {
    className: "flex items-center text-gray-700"
  }, /*#__PURE__*/React.createElement(CheckCircle, {
    className: "h-4 w-4 text-green-500 mr-2"
  }), "Automated backups"), /*#__PURE__*/React.createElement("li", {
    className: "flex items-center text-gray-700"
  }, /*#__PURE__*/React.createElement(CheckCircle, {
    className: "h-4 w-4 text-green-500 mr-2"
  }), "Performance monitoring"), /*#__PURE__*/React.createElement("li", {
    className: "flex items-center text-gray-700"
  }, /*#__PURE__*/React.createElement(CheckCircle, {
    className: "h-4 w-4 text-green-500 mr-2"
  }), "Security management")), /*#__PURE__*/React.createElement(Link, {
    to: "/services",
    className: "text-purple-600 font-semibold hover:text-purple-800 inline-flex items-center"
  }, "Learn More ", /*#__PURE__*/React.createElement(ArrowRight, {
    className: "ml-1 h-4 w-4"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-xl"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-2xl font-semibold text-gray-900 mb-4"
  }, "24/7 Support"), /*#__PURE__*/React.createElement("p", {
    className: "text-gray-700 mb-6"
  }, "Round-the-clock expert support to ensure your databases are always running at peak performance."), /*#__PURE__*/React.createElement("ul", {
    className: "space-y-2 mb-6"
  }, /*#__PURE__*/React.createElement("li", {
    className: "flex items-center text-gray-700"
  }, /*#__PURE__*/React.createElement(CheckCircle, {
    className: "h-4 w-4 text-green-500 mr-2"
  }), "Expert technicians"), /*#__PURE__*/React.createElement("li", {
    className: "flex items-center text-gray-700"
  }, /*#__PURE__*/React.createElement(CheckCircle, {
    className: "h-4 w-4 text-green-500 mr-2"
  }), "Proactive monitoring"), /*#__PURE__*/React.createElement("li", {
    className: "flex items-center text-gray-700"
  }, /*#__PURE__*/React.createElement(CheckCircle, {
    className: "h-4 w-4 text-green-500 mr-2"
  }), "Rapid response times")), /*#__PURE__*/React.createElement(Link, {
    to: "/services",
    className: "text-green-600 font-semibold hover:text-green-800 inline-flex items-center"
  }, "Learn More ", /*#__PURE__*/React.createElement(ArrowRight, {
    className: "ml-1 h-4 w-4"
  })))))), /*#__PURE__*/React.createElement("section", {
    className: "py-20 bg-gray-50"
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-center mb-16"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "text-3xl md:text-4xl font-bold text-gray-900 mb-4"
  }, "What Our Clients Say"), /*#__PURE__*/React.createElement("p", {
    className: "text-xl text-gray-600 max-w-3xl mx-auto"
  }, "Trusted by thousands of businesses worldwide for reliable cloud database solutions.")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-3 gap-8"
  }, testimonials.map((testimonial, index) => /*#__PURE__*/React.createElement("div", {
    key: index,
    className: "bg-white p-8 rounded-xl shadow-lg"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex mb-4"
  }, [...Array(testimonial.rating)].map((_, i) => /*#__PURE__*/React.createElement(Star, {
    key: i,
    className: "h-5 w-5 text-yellow-400 fill-current"
  }))), /*#__PURE__*/React.createElement("p", {
    className: "text-gray-700 mb-6 leading-relaxed"
  }, "\"", testimonial.content, "\""), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "font-semibold text-gray-900"
  }, testimonial.name), /*#__PURE__*/React.createElement("div", {
    className: "text-sm text-gray-600"
  }, testimonial.role, " at ", testimonial.company))))))), /*#__PURE__*/React.createElement("section", {
    className: "py-20 bg-gradient-to-r from-blue-600 to-purple-600"
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "text-3xl md:text-4xl font-bold text-white mb-4"
  }, "Ready to Transform Your Database Infrastructure?"), /*#__PURE__*/React.createElement("p", {
    className: "text-xl text-blue-100 mb-8 max-w-3xl mx-auto"
  }, "Join thousands of businesses that trust DB4Cloud for their database needs. Start your free trial today and experience the difference."), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col sm:flex-row gap-4 justify-center"
  }, /*#__PURE__*/React.createElement(Link, {
    to: "/get-started",
    className: "bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
  }, "Start Free Trial"), /*#__PURE__*/React.createElement(Link, {
    to: "/services",
    className: "border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
  }, "View Services")))));
};
export default Home;