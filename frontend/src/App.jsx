import { useState, useEffect } from 'react'
import axios from 'axios'
import Header from './client/template/Header';
import './index.css'
import Banner from './client/template/Banner';
import Home from './client/component/Home';
import HeroArea from './client/component/HeroArea';
import Footer from './client/template/Footer';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AdminLayout from './client/component/admin/layout/LayoutAdmin';
import Dashboard from './client/component/admin/Dasboard';
import Sidebar from './client/component/admin/layout/SideBar';
import AddTour from './client/component/admin/AddTour';
import AdminProfileTourForm from './client/component/admin/ManagerAdmin';
import AdminUserManagement from './client/component/admin/UserManager';


function App() {


  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/admin" element={<Sidebar />}>
            <Route index element={<Dashboard />} />
            <Route path="tours/add" element={<AddTour />} />
            <Route path="manage" element={<AdminProfileTourForm />} />
            <Route path="user" element={<AdminUserManagement />} />
          </Route>
        </Routes>
      </BrowserRouter>
      {/* <Header></Header>
      <Banner></Banner>
      <HeroArea></HeroArea>
      <Home />
      <Footer></Footer> */}
    </>
  )
}

export default App
