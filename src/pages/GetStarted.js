import React, { useState } from 'react';
import { CheckCircle, ArrowRight, Database, Zap, Users, Clock, Star } from 'lucide-react';
const GetStarted = () => {
  const [selectedPlan, setSelectedPlan] = useState('professional');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    phone: '',
    projectType: '',
    databaseSize: '',
    currentProvider: '',
    timeline: '',
    additionalInfo: ''
  });
  const handleInputChange = e => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  const handleSubmit = e => {
    e.preventDefault();
    console.log('Form submitted:', {
      ...formData,
      selectedPlan
    });
    alert('Thank you! We\'ll contact you within 24 hours to get you started.');
  };
  const plans = [{
    id: 'starter',
    name: 'Starter',
    price: '$29',
    period: '/month',
    description: 'Perfect for small projects and testing',
    features: ['Up to 5 databases', '10 GB storage', 'Basic monitoring', 'Email support', '99.5% uptime SLA'],
    popular: false
  }, {
    id: 'professional',
    name: 'Professional',
    price: '$99',
    period: '/month',
    description: 'Ideal for growing businesses',
    features: ['Up to 20 databases', '100 GB storage', 'Advanced monitoring', '24/7 chat support', '99.9% uptime SLA', 'Performance optimization'],
    popular: true
  }, {
    id: 'enterprise',
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'For large-scale operations',
    features: ['Unlimited databases', 'Custom storage', 'Real-time monitoring', '24/7 phone support', '99.99% uptime SLA', 'Dedicated account manager'],
    popular: false
  }];
  const steps = [{
    number: 1,
    title: 'Choose Your Plan',
    description: 'Select the plan that best fits your needs. You can always upgrade later.',
    icon: Database
  }, {
    number: 2,
    title: 'Provide Project Details',
    description: 'Tell us about your project so we can prepare the best setup for you.',
    icon: Users
  }, {
    number: 3,
    title: 'Quick Setup Call',
    description: 'Our experts will schedule a brief call to configure your environment.',
    icon: Clock
  }, {
    number: 4,
    title: 'Start Building',
    description: 'Begin using your optimized database infrastructure immediately.',
    icon: Zap
  }];
  const benefits = ['Free migration assistance', '14-day money-back guarantee', 'No setup fees', 'Dedicated onboarding specialist', 'Free performance optimization', '24/7 technical support'];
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
  }, "Get Started with ", /*#__PURE__*/React.createElement("span", {
    className: "text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600"
  }, "DB4Cloud")), /*#__PURE__*/React.createElement("p", {
    className: "text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed"
  }, "Launch your cloud database infrastructure in minutes. Choose your plan, provide your details, and we'll have you up and running today."), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-center space-x-8 text-sm text-gray-600"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center"
  }, /*#__PURE__*/React.createElement(CheckCircle, {
    className: "h-5 w-5 text-green-500 mr-2"
  }), "Free 14-day trial"), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center"
  }, /*#__PURE__*/React.createElement(CheckCircle, {
    className: "h-5 w-5 text-green-500 mr-2"
  }), "No credit card required"), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center"
  }, /*#__PURE__*/React.createElement(CheckCircle, {
    className: "h-5 w-5 text-green-500 mr-2"
  }), "Setup in 24 hours"))))), /*#__PURE__*/React.createElement("section", {
    className: "py-20 bg-white"
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-center mb-16"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "text-3xl md:text-4xl font-bold text-gray-900 mb-4"
  }, "How It Works"), /*#__PURE__*/React.createElement("p", {
    className: "text-xl text-gray-600 max-w-3xl mx-auto"
  }, "Getting started is simple. Follow these four easy steps to launch your database infrastructure.")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-4 gap-8"
  }, steps.map((step, index) => /*#__PURE__*/React.createElement("div", {
    key: index,
    className: "text-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "relative mb-8"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-20 h-20 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4"
  }, /*#__PURE__*/React.createElement(step.icon, {
    className: "h-8 w-8"
  })), /*#__PURE__*/React.createElement("div", {
    className: "absolute -top-2 -right-2 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold"
  }, step.number), index < steps.length - 1 && /*#__PURE__*/React.createElement("div", {
    className: "hidden md:block absolute top-10 left-full w-full h-0.5 bg-gray-300 transform -translate-y-1/2"
  })), /*#__PURE__*/React.createElement("h3", {
    className: "text-xl font-semibold text-gray-900 mb-4"
  }, step.title), /*#__PURE__*/React.createElement("p", {
    className: "text-gray-600 leading-relaxed"
  }, step.description)))))), /*#__PURE__*/React.createElement("section", {
    className: "py-20 bg-gray-50"
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-center mb-16"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "text-3xl md:text-4xl font-bold text-gray-900 mb-4"
  }, "Choose Your Plan"), /*#__PURE__*/React.createElement("p", {
    className: "text-xl text-gray-600 max-w-3xl mx-auto"
  }, "Select the plan that best fits your needs. You can upgrade or downgrade at any time.")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-3 gap-8"
  }, plans.map(plan => /*#__PURE__*/React.createElement("div", {
    key: plan.id,
    className: `relative bg-white rounded-2xl shadow-lg p-8 cursor-pointer transition-all ${selectedPlan === plan.id ? 'ring-2 ring-blue-600 transform scale-105' : 'hover:shadow-xl'} ${plan.popular ? 'border-2 border-purple-600' : 'border border-gray-200'}`,
    onClick: () => setSelectedPlan(plan.id)
  }, plan.popular && /*#__PURE__*/React.createElement("div", {
    className: "absolute -top-4 left-1/2 transform -translate-x-1/2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-purple-600 text-white px-4 py-1 rounded-full text-sm font-medium flex items-center"
  }, /*#__PURE__*/React.createElement(Star, {
    className: "h-4 w-4 mr-1"
  }), "Most Popular")), /*#__PURE__*/React.createElement("div", {
    className: "text-center mb-8"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-2xl font-bold text-gray-900 mb-2"
  }, plan.name), /*#__PURE__*/React.createElement("p", {
    className: "text-gray-600 mb-4"
  }, plan.description), /*#__PURE__*/React.createElement("div", {
    className: "flex items-baseline justify-center"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-5xl font-bold text-gray-900"
  }, plan.price), /*#__PURE__*/React.createElement("span", {
    className: "text-gray-600 ml-2"
  }, plan.period))), /*#__PURE__*/React.createElement("ul", {
    className: "space-y-4 mb-8"
  }, plan.features.map((feature, index) => /*#__PURE__*/React.createElement("li", {
    key: index,
    className: "flex items-center"
  }, /*#__PURE__*/React.createElement(CheckCircle, {
    className: "h-5 w-5 text-green-500 mr-3 flex-shrink-0"
  }), /*#__PURE__*/React.createElement("span", {
    className: "text-gray-700"
  }, feature)))), /*#__PURE__*/React.createElement("div", {
    className: "text-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: `w-6 h-6 rounded-full border-2 mx-auto ${selectedPlan === plan.id ? 'bg-blue-600 border-blue-600' : 'border-gray-300'}`
  }, selectedPlan === plan.id && /*#__PURE__*/React.createElement(CheckCircle, {
    className: "h-6 w-6 text-white"
  })))))))), /*#__PURE__*/React.createElement("section", {
    className: "py-20 bg-white"
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-center mb-16"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "text-3xl md:text-4xl font-bold text-gray-900 mb-4"
  }, "Tell Us About Your Project"), /*#__PURE__*/React.createElement("p", {
    className: "text-xl text-gray-600 max-w-3xl mx-auto"
  }, "Help us prepare the perfect setup for your needs. This information allows us to optimize your database configuration from day one.")), /*#__PURE__*/React.createElement("div", {
    className: "bg-white rounded-2xl shadow-xl overflow-hidden"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 lg:grid-cols-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "lg:col-span-2 p-8 lg:p-12"
  }, /*#__PURE__*/React.createElement("form", {
    onSubmit: handleSubmit,
    className: "space-y-6"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-2 gap-6"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    htmlFor: "firstName",
    className: "block text-sm font-medium text-gray-700 mb-2"
  }, "First Name *"), /*#__PURE__*/React.createElement("input", {
    type: "text",
    id: "firstName",
    name: "firstName",
    value: formData.firstName,
    onChange: handleInputChange,
    required: true,
    className: "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",
    placeholder: "John"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    htmlFor: "lastName",
    className: "block text-sm font-medium text-gray-700 mb-2"
  }, "Last Name *"), /*#__PURE__*/React.createElement("input", {
    type: "text",
    id: "lastName",
    name: "lastName",
    value: formData.lastName,
    onChange: handleInputChange,
    required: true,
    className: "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",
    placeholder: "Doe"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-2 gap-6"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    htmlFor: "email",
    className: "block text-sm font-medium text-gray-700 mb-2"
  }, "Email Address *"), /*#__PURE__*/React.createElement("input", {
    type: "email",
    id: "email",
    name: "email",
    value: formData.email,
    onChange: handleInputChange,
    required: true,
    className: "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",
    placeholder: "john@company.com"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    htmlFor: "company",
    className: "block text-sm font-medium text-gray-700 mb-2"
  }, "Company Name *"), /*#__PURE__*/React.createElement("input", {
    type: "text",
    id: "company",
    name: "company",
    value: formData.company,
    onChange: handleInputChange,
    required: true,
    className: "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",
    placeholder: "Your Company"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-2 gap-6"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    htmlFor: "phone",
    className: "block text-sm font-medium text-gray-700 mb-2"
  }, "Phone Number"), /*#__PURE__*/React.createElement("input", {
    type: "tel",
    id: "phone",
    name: "phone",
    value: formData.phone,
    onChange: handleInputChange,
    className: "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",
    placeholder: "+91 98765 43210"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    htmlFor: "projectType",
    className: "block text-sm font-medium text-gray-700 mb-2"
  }, "Project Type *"), /*#__PURE__*/React.createElement("select", {
    id: "projectType",
    name: "projectType",
    value: formData.projectType,
    onChange: handleInputChange,
    required: true,
    className: "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
  }, /*#__PURE__*/React.createElement("option", {
    value: ""
  }, "Select project type"), /*#__PURE__*/React.createElement("option", {
    value: "new-application"
  }, "New Application"), /*#__PURE__*/React.createElement("option", {
    value: "migration"
  }, "Database Migration"), /*#__PURE__*/React.createElement("option", {
    value: "scaling"
  }, "Scaling Existing System"), /*#__PURE__*/React.createElement("option", {
    value: "modernization"
  }, "Legacy Modernization"), /*#__PURE__*/React.createElement("option", {
    value: "other"
  }, "Other")))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-2 gap-6"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    htmlFor: "databaseSize",
    className: "block text-sm font-medium text-gray-700 mb-2"
  }, "Expected Database Size"), /*#__PURE__*/React.createElement("select", {
    id: "databaseSize",
    name: "databaseSize",
    value: formData.databaseSize,
    onChange: handleInputChange,
    className: "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
  }, /*#__PURE__*/React.createElement("option", {
    value: ""
  }, "Select size range"), /*#__PURE__*/React.createElement("option", {
    value: "small"
  }, "Less than 10 GB"), /*#__PURE__*/React.createElement("option", {
    value: "medium"
  }, "10 GB - 100 GB"), /*#__PURE__*/React.createElement("option", {
    value: "large"
  }, "100 GB - 1 TB"), /*#__PURE__*/React.createElement("option", {
    value: "enterprise"
  }, "More than 1 TB"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    htmlFor: "timeline",
    className: "block text-sm font-medium text-gray-700 mb-2"
  }, "Timeline"), /*#__PURE__*/React.createElement("select", {
    id: "timeline",
    name: "timeline",
    value: formData.timeline,
    onChange: handleInputChange,
    className: "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
  }, /*#__PURE__*/React.createElement("option", {
    value: ""
  }, "Select timeline"), /*#__PURE__*/React.createElement("option", {
    value: "immediate"
  }, "Immediate (within 1 week)"), /*#__PURE__*/React.createElement("option", {
    value: "month"
  }, "Within 1 month"), /*#__PURE__*/React.createElement("option", {
    value: "quarter"
  }, "Within 3 months"), /*#__PURE__*/React.createElement("option", {
    value: "planning"
  }, "Still planning")))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    htmlFor: "currentProvider",
    className: "block text-sm font-medium text-gray-700 mb-2"
  }, "Current Database Provider (if any)"), /*#__PURE__*/React.createElement("input", {
    type: "text",
    id: "currentProvider",
    name: "currentProvider",
    value: formData.currentProvider,
    onChange: handleInputChange,
    className: "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",
    placeholder: "e.g., AWS RDS, Google Cloud SQL, On-premise MySQL"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    htmlFor: "additionalInfo",
    className: "block text-sm font-medium text-gray-700 mb-2"
  }, "Additional Information"), /*#__PURE__*/React.createElement("textarea", {
    id: "additionalInfo",
    name: "additionalInfo",
    value: formData.additionalInfo,
    onChange: handleInputChange,
    rows: 4,
    className: "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",
    placeholder: "Tell us about any specific requirements, challenges, or questions you have..."
  })), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    className: "w-full bg-blue-600 text-white py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center"
  }, "Start My Free Trial", /*#__PURE__*/React.createElement(ArrowRight, {
    className: "ml-2 h-5 w-5"
  })))), /*#__PURE__*/React.createElement("div", {
    className: "bg-gradient-to-br from-blue-600 to-purple-600 p-8 lg:p-12 text-white"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-2xl font-bold mb-6"
  }, "What You Get"), /*#__PURE__*/React.createElement("div", {
    className: "space-y-4 mb-8"
  }, benefits.map((benefit, index) => /*#__PURE__*/React.createElement("div", {
    key: index,
    className: "flex items-center"
  }, /*#__PURE__*/React.createElement(CheckCircle, {
    className: "h-5 w-5 text-blue-200 mr-3 flex-shrink-0"
  }), /*#__PURE__*/React.createElement("span", null, benefit)))), /*#__PURE__*/React.createElement("div", {
    className: "bg-white bg-opacity-10 rounded-lg p-6"
  }, /*#__PURE__*/React.createElement("h4", {
    className: "font-semibold mb-2"
  }, "Selected Plan"), /*#__PURE__*/React.createElement("div", {
    className: "text-2xl font-bold mb-2"
  }, plans.find(p => p.id === selectedPlan)?.name), /*#__PURE__*/React.createElement("div", {
    className: "text-blue-200"
  }, plans.find(p => p.id === selectedPlan)?.price, plans.find(p => p.id === selectedPlan)?.period)), /*#__PURE__*/React.createElement("div", {
    className: "mt-8 p-6 bg-white bg-opacity-10 rounded-lg"
  }, /*#__PURE__*/React.createElement("h4", {
    className: "font-semibold mb-2"
  }, "Need Help?"), /*#__PURE__*/React.createElement("p", {
    className: "text-blue-100 text-sm mb-4"
  }, "Our team is here to help you choose the right plan and get set up quickly."), /*#__PURE__*/React.createElement("p", {
    className: "text-lg font-bold"
  }, "+91 98765 43210"))))))));
};
export default GetStarted;