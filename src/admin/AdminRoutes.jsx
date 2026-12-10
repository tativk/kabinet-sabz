
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import AdminLayout from "./layouts/AdminLayout";
import Dashboard from "./pages/Dashboard/Dashboard";
import Requests from "./pages/Requests/Requests";
import Orders from "./pages/Orders/Orders";
import Inbox from "./pages/Inbox/Inbox";
import Services from "./pages/Services/Services";
import Portfolio from "./pages/Portfolio/Portfolio";
import Colors from "./pages/Colors/Colors";
import Products from "./pages/Products/Products";
import Pages from "./pages/Pages/Pages";
import Journal from "./pages/Journal/Journal";
import FAQ from "./pages/FAQ/FAQ";
import Policies from "./pages/Policies/Policies";
import Commerce from "./pages/Commerce/Commerce";
import RequestDetail from "./pages/Requests/RequestDetail";

const AdminRoutes = () => {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="requests" element={<Requests />} />
        <Route path="orders" element={<Orders />} />
        <Route path="inbox" element={<Inbox />} />
        <Route path="services" element={<Services />} />
        <Route path="portfolio" element={<Portfolio />} />
        <Route path="colors" element={<Colors />} />
        <Route path="products" element={<Products />} />
        <Route path="pages" element={<Pages />} />
        <Route path="journal" element={<Journal />} />
        <Route path="faq" element={<FAQ />} />
        <Route path="policies" element={<Policies />} />
        <Route path="commerce" element={<Commerce />} />
        <Route path="requests/:requestId" element={<RequestDetail />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Route>
    </Routes>
  );
};

export default AdminRoutes;
