import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About";
import Services from "../pages/Services";
import PortfolioListing from "../pages/PortfolioListing";
import PortfolioDetail from "../pages/PortfolioDetail";
import Contact from "../pages/Contact";
import HomeOriginal from "../pages/HomeOriginal";
import Products from "../pages/Products";
import Sample from "../pages/Sample";
import Consultation from "../pages/Consultation";
import Takmahsol from "../pages/Takmahsol";
import FAQ from "../pages/FAQ";
import Rules from "../pages/Rules";
import Login from "../pages/login";
import Cart from "../pages/cart";
import ProjectRequest from "../pages/ProjectRequest";
import Blog from "../pages/Blog";
import ArticleDetails from "../pages/ArticleDetails";
import ServiceDetails from "../pages/ServiceDetails";
import Dashboard, { PanelLayout } from "../components/AdminDashboard";
import AdminAbout from "../components/AdminAbout";





const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/auth" element={<Navigate replace to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/About" element={<About />} />
      <Route path="/Services" element={<Services />} />
      <Route path="/" element={<Home />} />
      <Route path="/Portfolio" element={<PortfolioListing />} />
      <Route path="/portfolio/:slug" element={<PortfolioDetail />} />
      <Route path="/Contact" element={<Contact />} />
      <Route path="/HomeOriginal" element={<HomeOriginal />} />
      <Route path="/Products" element={<Products />} />
      <Route path="/Sample" element={<Sample />} />
      <Route path="/consultation" element={<Consultation />} />
      <Route path="/faq" element={<FAQ />} />
      <Route path="/Rules" element={<Rules />} />
      <Route path="/project-request" element={<ProjectRequest />} />
      <Route path="/Takmahsol" element={<Takmahsol />} />
      <Route path="/Blog" element={<Blog />} />
      <Route path="/ArticleDetails" element={<ArticleDetails />} />
      <Route path="/Services/:id" element={<ServiceDetails />} />  


    <Route path="/panel" element={<PanelLayout />}>
      <Route index element={<Dashboard />} />
      <Route path="about" element={<AdminAbout />} />
    </Route>


    </Routes>
  );
};

export default AppRoutes;
