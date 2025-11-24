import React from 'react'
import { BrowserRouter as Router, Routes, Link, } from 'react-router-dom'
import Home from "./Home";
import About from "./About";
import Safety from "./Safety";
import Careers from "./Careers";
import Blog from "./Blog";
import Press from "./Press";
import Contact from "./Contact";
export const Router = () => {
    return (
        <div>
            <Router>
                <Link to="/" >Home</Link>
                <Link to="/About">About</Link>
                <Link to="/Safety">Safety</Link>
                <Link to="/Careers">Careers</Link>
                <Link to="/Blog">Blog</Link>
                <Link to="/Press">Press</Link>
                <Link to="/Contact">Contact Us</Link>
                <Routes>
                    <Route path="/" element={<Home />}></Route>
                    <Route path="/About" element={<About />}></Route>
                    <Route path="/Safety" element={<Safety />}></Route>
                    <Route path="/Careers" element={<Careers />}></Route>
                    <Route path="/Blog" element={<Blog/>}></Route>
                    <Route path="/Press" element={<Press/>} ></Route>
                    <Route path="/Contact" element={<Contact/>} ></Route>
                </Routes>
            </Router>
        </div>
    )
}
export default Router;

