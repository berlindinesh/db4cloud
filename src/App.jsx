import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Industries from './pages/Industries';
import Services from './pages/Services';
import Careers from './pages/Careers';
import GetStarted from './pages/GetStarted';
function App() {
  return /*#__PURE__*/React.createElement(Router, null, /*#__PURE__*/React.createElement("div", {
    className: "min-h-screen bg-white"
  }, /*#__PURE__*/React.createElement(Navbar, null), /*#__PURE__*/React.createElement(Routes, null, /*#__PURE__*/React.createElement(Route, {
    path: "/",
    element: /*#__PURE__*/React.createElement(Home, null)
  }), /*#__PURE__*/React.createElement(Route, {
    path: "/industries",
    element: /*#__PURE__*/React.createElement(Industries, null)
  }), /*#__PURE__*/React.createElement(Route, {
    path: "/services",
    element: /*#__PURE__*/React.createElement(Services, null)
  }), /*#__PURE__*/React.createElement(Route, {
    path: "/careers",
    element: /*#__PURE__*/React.createElement(Careers, null)
  }), /*#__PURE__*/React.createElement(Route, {
    path: "/get-started",
    element: /*#__PURE__*/React.createElement(GetStarted, null)
  })), /*#__PURE__*/React.createElement(Footer, null)));
}
export default App;