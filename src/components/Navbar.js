import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Database, ChevronDown } from 'lucide-react';
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();
  const isActive = path => location.pathname === path;
  return /*#__PURE__*/React.createElement("nav", {
    className: "bg-white shadow-lg sticky top-0 z-50"
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between h-16"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center"
  }, /*#__PURE__*/React.createElement(Link, {
    to: "/",
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement(Database, {
    className: "h-8 w-8 text-blue-600"
  }), /*#__PURE__*/React.createElement("span", {
    className: "text-2xl font-bold text-gray-900"
  }, "DB4Cloud"))), /*#__PURE__*/React.createElement("div", {
    className: "hidden md:flex items-center space-x-8"
  }, /*#__PURE__*/React.createElement(Link, {
    to: "/",
    className: `px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive('/') ? 'text-blue-600 bg-blue-50' : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'}`
  }, "Home"), /*#__PURE__*/React.createElement(Link, {
    to: "/industries",
    className: `px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive('/industries') ? 'text-blue-600 bg-blue-50' : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'}`
  }, "Industries"), /*#__PURE__*/React.createElement("div", {
    className: "relative"
  }, /*#__PURE__*/React.createElement("button", {
    onMouseEnter: () => setServicesOpen(true),
    onMouseLeave: () => setServicesOpen(false),
    className: `px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center ${isActive('/services') ? 'text-blue-600 bg-blue-50' : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'}`
  }, "Services", /*#__PURE__*/React.createElement(ChevronDown, {
    className: "ml-1 h-4 w-4"
  })), servicesOpen && /*#__PURE__*/React.createElement("div", {
    className: "absolute top-full left-0 mt-1 w-48 bg-white rounded-md shadow-lg py-1 z-50",
    onMouseEnter: () => setServicesOpen(true),
    onMouseLeave: () => setServicesOpen(false)
  }, /*#__PURE__*/React.createElement(Link, {
    to: "/services",
    className: "block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
  }, "All Services"), /*#__PURE__*/React.createElement(Link, {
    to: "/services",
    className: "block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
  }, "Cloud Migration"), /*#__PURE__*/React.createElement(Link, {
    to: "/services",
    className: "block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
  }, "Database Management"), /*#__PURE__*/React.createElement(Link, {
    to: "/services",
    className: "block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
  }, "24/7 Support"))), /*#__PURE__*/React.createElement(Link, {
    to: "/careers",
    className: `px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive('/careers') ? 'text-blue-600 bg-blue-50' : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'}`
  }, "Careers"), /*#__PURE__*/React.createElement(Link, {
    to: "/get-started",
    className: "bg-blue-600 text-white px-6 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
  }, "Get Started")), /*#__PURE__*/React.createElement("div", {
    className: "md:hidden flex items-center"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setIsOpen(!isOpen),
    className: "text-gray-700 hover:text-blue-600"
  }, isOpen ? /*#__PURE__*/React.createElement(X, {
    className: "h-6 w-6"
  }) : /*#__PURE__*/React.createElement(Menu, {
    className: "h-6 w-6"
  })))), isOpen && /*#__PURE__*/React.createElement("div", {
    className: "md:hidden"
  }, /*#__PURE__*/React.createElement("div", {
    className: "px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t"
  }, /*#__PURE__*/React.createElement(Link, {
    to: "/",
    className: "block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md"
  }, "Home"), /*#__PURE__*/React.createElement(Link, {
    to: "/industries",
    className: "block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md"
  }, "Industries"), /*#__PURE__*/React.createElement(Link, {
    to: "/services",
    className: "block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md"
  }, "Services"), /*#__PURE__*/React.createElement(Link, {
    to: "/careers",
    className: "block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md"
  }, "Careers"), /*#__PURE__*/React.createElement(Link, {
    to: "/get-started",
    className: "block px-3 py-2 text-base font-medium bg-blue-600 text-white hover:bg-blue-700 rounded-md"
  }, "Get Started")))));
};
export default Navbar;