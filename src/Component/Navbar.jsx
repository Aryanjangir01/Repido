import React from 'react'
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './Navbar.css';



const Navbar = () => {
    const linkStyle = {
        color: "black",textDecoration: "none",  marginRight: "1px",fontWeight:"400",gap:"5px"


    }
    return (
        <Container className='w-75 sticky-top bg-white'>
            <Row>
                <Col md={12}>
                    <div className='h-100  '>
                        <div className="d-flex justify-content-between align-items-center py-3 me-3 ">
                            <div><img src="Logo.svg" alt="logo" style={{ height: "50px" }} />
                            </div>

                            <div style={{ marginLeft: "150px" }} className="">
                                <ul className='d-flex list-unstyled fs-6 mt-3'>
                                    <li className='plist '> <Link style={linkStyle} to="/">Home</Link></li>
                                    <li className='plist ms-3'> <Link style={linkStyle} to="/About">About</Link></li>
                                    <li className='plist ms-3'><Link style={linkStyle} to="/Safety">Safety</Link></li>
                                    <li className='plist ms-3'> <Link style={linkStyle} to="/Careers">Careers</Link></li>
                                    <li className='plist ms-3'> <Link style={linkStyle} to="/Blog">Blog</Link></li>
                                    <li className='plist ms-3'><Link style={linkStyle} to="/Press">Press</Link></li>
                                    <li className='plist ms-3'> <Link style={linkStyle} to="/Contact">Contact Us</Link></li>
                                </ul>
                            </div>

                            <Button className=' border-0 fw-bold' style={{backgroundColor:"black" ,borderTopLeftRadius: "20px", borderTopRightRadius: "20px", borderBottomRightRadius: "0", borderBottomLeftRadius: "20px", height: "40px", width: "160px" }} >Download App</Button>
                        </div>
                    </div>
                </Col>
            </Row>
        </Container>
    )
}
export default Navbar;
