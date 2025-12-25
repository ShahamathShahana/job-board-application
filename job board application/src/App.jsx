import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'
import FavoriteJobs from "./components/FavoriteJobs";
import JobDetailsPage from "./pages/JobDetailsPage";
import JobListPage from "./pages/JobListPage";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import SearchFilter from "./components/SearchFilter";

function App() {

  return (
    <>
    <BrowserRouter>
    <Header/>
    {/* <Hero/> */}
     <Routes>
  <Route path="/" element={<Hero />} />
  <Route path="/browsejobs" element={<JobListPage />} />
  <Route path="/details/:id" element={<JobDetailsPage />} />
  <Route path="/favorites" element={<FavoriteJobs />} />
  {/* <Route path="/" element={ <Footer/>} /> */}
</Routes>
<Footer/>
</BrowserRouter>
    </>

  )
}

export default App





      

