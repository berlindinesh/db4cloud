import React from 'react';
import { Database, Cloud, Shield, Settings, Monitor, Users, ArrowRight, CheckCircle } from 'lucide-react';
const Services = () => {
  const services = [{
    icon: Cloud,
    title: "Cloud Migration",
    description: "Seamlessly migrate your existing databases to the cloud with zero downtime and optimized performance.",
    features: ["Zero-downtime migration", "Data integrity assurance", "Performance optimization", "Multi-cloud support", "Rollback capabilities"],
    color: "blue"
  }, {
    icon: Database,
    title: "Database Management",
    description: "Complete database administration services with automated backups, monitoring, and maintenance.",
    features: ["Automated backups", "Performance monitoring", "Security management", "Query optimization", "Capacity planning"],
    color: "purple"
  }, {
    icon: Shield,
    title: "Security & Compliance",
    description: "Enterprise-grade security with compliance certifications and advanced access controls.",
    features: ["Data encryption", "Access controls", "Compliance reporting", "Audit trails", "Threat detection"],
    color: "green"
  }, {
    icon: Settings,
    title: "Performance Optimization",
    description: "Optimize your database performance with intelligent tuning and resource management.",
    features: ["Query optimization", "Index management", "Resource scaling", "Performance analytics", "Bottleneck identification"],
    color: "orange"
  }, {
    icon: Monitor,
    title: "Monitoring & Analytics",
    description: "Real-time monitoring and comprehensive analytics to keep your databases running smoothly.",
    features: ["Real-time monitoring", "Custom dashboards", "Alert management", "Performance insights", "Trend analysis"],
    color: "red"
  }, {
    icon: Users,
    title: "24/7 Expert Support",
    description: "Round-the-clock expert support to ensure your databases are always running at peak performance.",
    features: ["Expert technicians", "Proactive monitoring", "Rapid response times", "Phone & chat support", "Priority escalation"],
    color: "indigo"
  }];
  const getColorClasses = color => {
    const colorMap = {
      blue: "bg-blue-50 text-blue-600 border-blue-200",
      purple: "bg-purple-50 text-purple-600 border-purple-200",
      green: "bg-green-50 text-green-600 border-green-200",
      orange: "bg-orange-50 text-orange-600 border-orange-200",
      red: "bg-red-50 text-red-600 border-red-200",
      indigo: "bg-indigo-50 text-indigo-600 border-indigo-200"
    };
    return colorMap[color] || colorMap.blue;
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "min-h-screen"
  }, /*#__PURE__*/React.createElement("section", {
    className: "bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20"
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-center"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "text-4xl md:text-5xl font-bold text-gray-900 mb-6"
  }, "Our ", /*#__PURE__*/React.createElement("span", {
    className: "text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600"
  }, "Services")), /*#__PURE__*/React.createElement("p", {
    className: "text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed"
  }, "Comprehensive cloud database solutions designed to meet all your business needs. From migration to ongoing management, we've got you covered.")))), /*#__PURE__*/React.createElement("section", {
    className: "py-20 bg-white"
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
  }, services.map((service, index) => /*#__PURE__*/React.createElement("div", {
    key: index,
    className: "bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-shadow"
  }, /*#__PURE__*/React.createElement("div", {
    className: `w-16 h-16 rounded-lg flex items-center justify-center mb-6 ${getColorClasses(service.color)}`
  }, /*#__PURE__*/React.createElement(service.icon, {
    className: "h-8 w-8"
  })), /*#__PURE__*/React.createElement("h3", {
    className: "text-2xl font-semibold text-gray-900 mb-4"
  }, service.title), /*#__PURE__*/React.createElement("p", {
    className: "text-gray-600 mb-6 leading-relaxed"
  }, service.description), /*#__PURE__*/React.createElement("ul", {
    className: "space-y-3 mb-8"
  }, service.features.map((feature, featureIndex) => /*#__PURE__*/React.createElement("li", {
    key: featureIndex,
    className: "flex items-start"
  }, /*#__PURE__*/React.createElement(CheckCircle, {
    className: "h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0"
  }), /*#__PURE__*/React.createElement("span", {
    className: "text-gray-700"
  }, feature)))), /*#__PURE__*/React.createElement("button", {
    className: "w-full bg-gray-900 text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center"
  }, "Learn More", /*#__PURE__*/React.createElement(ArrowRight, {
    className: "ml-2 h-4 w-4"
  }))))))), /*#__PURE__*/React.createElement("section", {
    className: "py-20 bg-gray-50"
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-center mb-16"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "text-3xl md:text-4xl font-bold text-gray-900 mb-4"
  }, "How We Work"), /*#__PURE__*/React.createElement("p", {
    className: "text-xl text-gray-600 max-w-3xl mx-auto"
  }, "Our proven process ensures smooth project delivery and exceptional results.")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-4 gap-8"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold"
  }, "1"), /*#__PURE__*/React.createElement("h3", {
    className: "text-xl font-semibold text-gray-900 mb-4"
  }, "Assessment"), /*#__PURE__*/React.createElement("p", {
    className: "text-gray-600"
  }, "We analyze your current infrastructure and requirements to create a customized solution plan.")), /*#__PURE__*/React.createElement("div", {
    className: "text-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-16 h-16 bg-purple-600 text-white rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold"
  }, "2"), /*#__PURE__*/React.createElement("h3", {
    className: "text-xl font-semibold text-gray-900 mb-4"
  }, "Planning"), /*#__PURE__*/React.createElement("p", {
    className: "text-gray-600"
  }, "Detailed project planning with timelines, milestones, and risk assessment to ensure smooth execution.")), /*#__PURE__*/React.createElement("div", {
    className: "text-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold"
  }, "3"), /*#__PURE__*/React.createElement("h3", {
    className: "text-xl font-semibold text-gray-900 mb-4"
  }, "Implementation"), /*#__PURE__*/React.createElement("p", {
    className: "text-gray-600"
  }, "Careful implementation of your database solution with continuous monitoring and quality assurance.")), /*#__PURE__*/React.createElement("div", {
    className: "text-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-16 h-16 bg-indigo-600 text-white rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold"
  }, "4"), /*#__PURE__*/React.createElement("h3", {
    className: "text-xl font-semibold text-gray-900 mb-4"
  }, "Support"), /*#__PURE__*/React.createElement("p", {
    className: "text-gray-600"
  }, "Ongoing support and maintenance to ensure optimal performance and reliability of your database systems."))))), /*#__PURE__*/React.createElement("section", {
    className: "py-20 bg-gradient-to-r from-blue-600 to-purple-600"
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "text-3xl md:text-4xl font-bold text-white mb-4"
  }, "Ready to Get Started?"), /*#__PURE__*/React.createElement("p", {
    className: "text-xl text-blue-100 mb-8 max-w-3xl mx-auto"
  }, "Let's discuss how our services can help transform your database infrastructure. Contact us for a free consultation and custom solution design."), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col sm:flex-row gap-4 justify-center"
  }, /*#__PURE__*/React.createElement("button", {
    className: "bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
  }, "Get Free Consultation"), /*#__PURE__*/React.createElement("button", {
    className: "border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
  }, "View Case Studies")))));
};
export default Services;