import React from 'react'
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { Navigate } from 'react-router-dom';
import './Navbar.css';
import { Home } from '../pages/Home';


const Navbar = () => {
    const Homerender =useNavigate()
   const onhandle = ()=>{
    navigate("/Home")
   }
    return (
            <Container className='w-75 sticky-top bg-white'>
                <Row>
                    <Col md={12}>
                        <div className='h-100  '>
                            <div className="d-flex justify-content-between align-items-center py-3 me-3 ">
                                <div><img src="Logo.svg" alt="logo" style={{ height: "50px" }} />
                                </div>

                                <div className='ms-auto '>
                                    <ul className='list-unstyled d-flex gap-4  mt-3 me-5'>
                                        <li onClick={onhandle}><Link>Home</Link> </li>
                                        <li>About</li>
                                        <li>Safety</li>
                                        <li>Careers</li>
                                        <li>Blog</li>
                                        <li>Press</li>
                                        <li>Contact Us</li>
                                    </ul>
                                </div>

                                <Button className='bg-dark border-0 fw-bold'    style={{ borderTopLeftRadius: "20px", borderTopRightRadius: "20px",borderBottomRightRadius: "0",borderBottomLeftRadius: "20px", height:"40px", width:"160px"}} >Download App</Button>
                            </div>
                        </div>
                    </Col>
                </Row>
            </Container>
    )
}
export default Navbar;
