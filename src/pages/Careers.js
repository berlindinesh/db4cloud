import React, { useState } from 'react';
import { MapPin, Clock, Users, Briefcase, Heart, Zap, Award, ArrowRight, Search } from 'lucide-react';
const Careers = () => {
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const jobOpenings = [{
    title: "Senior Database Engineer",
    department: "Engineering",
    location: "Mumbai, India",
    type: "Full-time",
    experience: "5+ years",
    description: "Lead the development of our core database infrastructure and optimization systems.",
    requirements: ["PostgreSQL/MySQL expertise", "Cloud platforms (AWS/Azure/GCP)", "Performance tuning", "Team leadership"],
    posted: "2 days ago"
  }, {
    title: "Cloud Solutions Architect",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    experience: "7+ years",
    description: "Design and implement scalable cloud database solutions for enterprise clients.",
    requirements: ["Cloud architecture", "Database design", "Client interaction", "Solution design"],
    posted: "1 week ago"
  }, {
    title: "DevOps Engineer",
    department: "Engineering",
    location: "Bangalore, India",
    type: "Full-time",
    experience: "3+ years",
    description: "Manage and optimize our cloud infrastructure and deployment pipelines.",
    requirements: ["Kubernetes", "Docker", "CI/CD pipelines", "Infrastructure as Code"],
    posted: "3 days ago"
  }, {
    title: "Product Manager",
    department: "Product",
    location: "Mumbai, India",
    type: "Full-time",
    experience: "4+ years",
    description: "Drive product strategy and roadmap for our database management platform.",
    requirements: ["Product management", "Technical background", "Market analysis", "Stakeholder management"],
    posted: "5 days ago"
  }, {
    title: "Customer Success Manager",
    department: "Customer Success",
    location: "Remote",
    type: "Full-time",
    experience: "3+ years",
    description: "Ensure customer satisfaction and drive adoption of our database solutions.",
    requirements: ["Customer relationship management", "Technical aptitude", "Communication skills", "Problem solving"],
    posted: "1 week ago"
  }, {
    title: "Sales Engineer",
    department: "Sales",
    location: "Delhi, India",
    type: "Full-time",
    experience: "4+ years",
    description: "Support sales team with technical expertise and customer demonstrations.",
    requirements: ["Technical sales", "Database knowledge", "Presentation skills", "Client management"],
    posted: "4 days ago"
  }];
  const benefits = [{
    icon: Heart,
    title: "Health & Wellness",
    description: "Comprehensive health insurance, mental health support, and wellness programs for you and your family."
  }, {
    icon: Zap,
    title: "Professional Growth",
    description: "Learning stipend, conference attendance, certification support, and clear career progression paths."
  }, {
    icon: Users,
    title: "Work-Life Balance",
    description: "Flexible working hours, remote work options, unlimited PTO, and family-friendly policies."
  }, {
    icon: Award,
    title: "Competitive Package",
    description: "Market-competitive salary, equity participation, performance bonuses, and comprehensive benefits."
  }];
  const values = [{
    title: "Innovation First",
    description: "We encourage creative thinking and provide resources to turn ideas into reality."
  }, {
    title: "Customer Obsession",
    description: "Every decision we make is guided by what's best for our customers."
  }, {
    title: "Team Collaboration",
    description: "We believe the best solutions come from diverse teams working together."
  }, {
    title: "Continuous Learning",
    description: "We invest in our people's growth and encourage lifelong learning."
  }];
  const filteredJobs = jobOpenings.filter(job => {
    const departmentMatch = selectedDepartment === 'all' || job.department === selectedDepartment;
    const locationMatch = selectedLocation === 'all' || job.location.includes(selectedLocation);
    return departmentMatch && locationMatch;
  });
  const departments = ['all', ...Array.from(new Set(jobOpenings.map(job => job.department)))];
  const locations = ['all', 'Mumbai', 'Bangalore', 'Delhi', 'Remote'];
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
  }, "Join Our ", /*#__PURE__*/React.createElement("span", {
    className: "text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600"
  }, "Amazing Team")), /*#__PURE__*/React.createElement("p", {
    className: "text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed"
  }, "Help us build the future of cloud database technology. Join a team of passionate professionals who are transforming how businesses manage their data."), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col sm:flex-row gap-4 justify-center"
  }, /*#__PURE__*/React.createElement("button", {
    className: "bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
  }, "View Open Positions"), /*#__PURE__*/React.createElement("button", {
    className: "border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-600 hover:text-white transition-colors"
  }, "Learn About Culture"))))), /*#__PURE__*/React.createElement("section", {
    className: "py-20 bg-white"
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-center mb-16"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "text-3xl md:text-4xl font-bold text-gray-900 mb-4"
  }, "Our Values"), /*#__PURE__*/React.createElement("p", {
    className: "text-xl text-gray-600 max-w-3xl mx-auto"
  }, "The principles that guide how we work, make decisions, and treat each other.")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
  }, values.map((value, index) => /*#__PURE__*/React.createElement("div", {
    key: index,
    className: "text-center"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-xl font-semibold text-gray-900 mb-4"
  }, value.title), /*#__PURE__*/React.createElement("p", {
    className: "text-gray-600 leading-relaxed"
  }, value.description)))))), /*#__PURE__*/React.createElement("section", {
    className: "py-20 bg-gray-50"
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-center mb-16"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "text-3xl md:text-4xl font-bold text-gray-900 mb-4"
  }, "Why Work With Us"), /*#__PURE__*/React.createElement("p", {
    className: "text-xl text-gray-600 max-w-3xl mx-auto"
  }, "We believe in taking care of our team so they can do their best work.")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
  }, benefits.map((benefit, index) => /*#__PURE__*/React.createElement("div", {
    key: index,
    className: "bg-white p-8 rounded-xl shadow-lg text-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6"
  }, /*#__PURE__*/React.createElement(benefit.icon, {
    className: "h-8 w-8 text-blue-600"
  })), /*#__PURE__*/React.createElement("h3", {
    className: "text-xl font-semibold text-gray-900 mb-4"
  }, benefit.title), /*#__PURE__*/React.createElement("p", {
    className: "text-gray-600 leading-relaxed"
  }, benefit.description)))))), /*#__PURE__*/React.createElement("section", {
    className: "py-20 bg-white"
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-center mb-16"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "text-3xl md:text-4xl font-bold text-gray-900 mb-4"
  }, "Open Positions"), /*#__PURE__*/React.createElement("p", {
    className: "text-xl text-gray-600 max-w-3xl mx-auto"
  }, "Find your next opportunity and help us build the future of database technology.")), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col md:flex-row gap-4 mb-8"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex-1"
  }, /*#__PURE__*/React.createElement("label", {
    className: "block text-sm font-medium text-gray-700 mb-2"
  }, "Department"), /*#__PURE__*/React.createElement("select", {
    value: selectedDepartment,
    onChange: e => setSelectedDepartment(e.target.value),
    className: "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
  }, departments.map(dept => /*#__PURE__*/React.createElement("option", {
    key: dept,
    value: dept
  }, dept === 'all' ? 'All Departments' : dept)))), /*#__PURE__*/React.createElement("div", {
    className: "flex-1"
  }, /*#__PURE__*/React.createElement("label", {
    className: "block text-sm font-medium text-gray-700 mb-2"
  }, "Location"), /*#__PURE__*/React.createElement("select", {
    value: selectedLocation,
    onChange: e => setSelectedLocation(e.target.value),
    className: "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
  }, locations.map(location => /*#__PURE__*/React.createElement("option", {
    key: location,
    value: location
  }, location === 'all' ? 'All Locations' : location))))), /*#__PURE__*/React.createElement("div", {
    className: "space-y-6"
  }, filteredJobs.map((job, index) => /*#__PURE__*/React.createElement("div", {
    key: index,
    className: "bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-shadow"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col lg:flex-row lg:items-center lg:justify-between"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-4 mb-4"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-2xl font-semibold text-gray-900"
  }, job.title), /*#__PURE__*/React.createElement("span", {
    className: "bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
  }, job.department)), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-6 mb-4 text-gray-600"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center"
  }, /*#__PURE__*/React.createElement(MapPin, {
    className: "h-4 w-4 mr-2"
  }), job.location), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center"
  }, /*#__PURE__*/React.createElement(Clock, {
    className: "h-4 w-4 mr-2"
  }), job.type), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center"
  }, /*#__PURE__*/React.createElement(Briefcase, {
    className: "h-4 w-4 mr-2"
  }), job.experience)), /*#__PURE__*/React.createElement("p", {
    className: "text-gray-700 mb-4 leading-relaxed"
  }, job.description), /*#__PURE__*/React.createElement("div", {
    className: "mb-4"
  }, /*#__PURE__*/React.createElement("h4", {
    className: "font-semibold text-gray-900 mb-2"
  }, "Key Requirements:"), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap gap-2"
  }, job.requirements.map((req, reqIndex) => /*#__PURE__*/React.createElement("span", {
    key: reqIndex,
    className: "bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
  }, req)))), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-gray-500"
  }, "Posted ", job.posted)), /*#__PURE__*/React.createElement("div", {
    className: "mt-6 lg:mt-0 lg:ml-8"
  }, /*#__PURE__*/React.createElement("button", {
    className: "bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center"
  }, "Apply Now", /*#__PURE__*/React.createElement(ArrowRight, {
    className: "ml-2 h-4 w-4"
  }))))))), filteredJobs.length === 0 && /*#__PURE__*/React.createElement("div", {
    className: "text-center py-12"
  }, /*#__PURE__*/React.createElement(Search, {
    className: "h-16 w-16 text-gray-400 mx-auto mb-4"
  }), /*#__PURE__*/React.createElement("h3", {
    className: "text-xl font-semibold text-gray-900 mb-2"
  }, "No positions found"), /*#__PURE__*/React.createElement("p", {
    className: "text-gray-600"
  }, "Try adjusting your filters or check back later for new opportunities.")))), /*#__PURE__*/React.createElement("section", {
    className: "py-20 bg-gray-50"
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-center mb-16"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "text-3xl md:text-4xl font-bold text-gray-900 mb-4"
  }, "Our Hiring Process"), /*#__PURE__*/React.createElement("p", {
    className: "text-xl text-gray-600 max-w-3xl mx-auto"
  }, "We've designed our process to be transparent, efficient, and respectful of your time.")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-4 gap-8"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold"
  }, "1"), /*#__PURE__*/React.createElement("h3", {
    className: "text-xl font-semibold text-gray-900 mb-4"
  }, "Application Review"), /*#__PURE__*/React.createElement("p", {
    className: "text-gray-600"
  }, "We review your application and resume within 2-3 business days.")), /*#__PURE__*/React.createElement("div", {
    className: "text-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-16 h-16 bg-purple-600 text-white rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold"
  }, "2"), /*#__PURE__*/React.createElement("h3", {
    className: "text-xl font-semibold text-gray-900 mb-4"
  }, "Initial Screening"), /*#__PURE__*/React.createElement("p", {
    className: "text-gray-600"
  }, "Brief phone or video call to discuss your background and the role.")), /*#__PURE__*/React.createElement("div", {
    className: "text-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold"
  }, "3"), /*#__PURE__*/React.createElement("h3", {
    className: "text-xl font-semibold text-gray-900 mb-4"
  }, "Technical Interview"), /*#__PURE__*/React.createElement("p", {
    className: "text-gray-600"
  }, "Technical discussion and problem-solving session with our team.")), /*#__PURE__*/React.createElement("div", {
    className: "text-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-16 h-16 bg-indigo-600 text-white rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold"
  }, "4"), /*#__PURE__*/React.createElement("h3", {
    className: "text-xl font-semibold text-gray-900 mb-4"
  }, "Final Interview"), /*#__PURE__*/React.createElement("p", {
    className: "text-gray-600"
  }, "Meet with team members and leadership to ensure mutual fit."))))), /*#__PURE__*/React.createElement("section", {
    className: "py-20 bg-gradient-to-r from-blue-600 to-purple-600"
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "text-3xl md:text-4xl font-bold text-white mb-4"
  }, "Ready to Make an Impact?"), /*#__PURE__*/React.createElement("p", {
    className: "text-xl text-blue-100 mb-8 max-w-3xl mx-auto"
  }, "Don't see a perfect match? We're always looking for talented individuals. Send us your resume and let's start a conversation."), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col sm:flex-row gap-4 justify-center"
  }, /*#__PURE__*/React.createElement("button", {
    className: "bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
  }, "Send Resume"), /*#__PURE__*/React.createElement("button", {
    className: "border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
  }, "Contact HR Team")))));
};
export default Careers;