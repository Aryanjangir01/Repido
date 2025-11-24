import { Container, Row, Col } from "react-bootstrap";

function footer() {
    return (
        <footer className="w-100" style={{ height: "380px", backgroundColor: "black", marginTop: "150px" }}>
            <Container className="w-75" >
                <Row className="" style={{borderBottom:"1px solid rgba(43, 42, 41, 1) "}} >
                    <Col md={4} >
                        <div className="d-flex">
                            <div className="">
                                <h6 className="text-white fw-bold  mt-5 ms-4">Customer App</h6>
                                <div className="mt-5 ms-1">
                                    <a href="https://apps.apple.com/in/app/rapido-bike-taxi-auto-cabs/id1198464606">
                                        <img src="play_store.svg" />
                                    </a>
                                </div>
                                <div className="mt-4 ms-1">
                                    <a href="https://apps.apple.com/in/app/rapido-bike-taxi-auto-cabs/id1198464606">
                                        <img src="app_store.svg" />
                                    </a>
                                </div>
                            </div>
                            <div className="ms-5">
                                <h6 className="text-white fw-bold  mt-5 ms-5">Captain App</h6>
                                <div className="mt-5 ms-2">
                                    <a href="https://apps.apple.com/in/app/rapido-bike-taxi-auto-cabs/id1198464606">
                                        <img src="play_store.svg" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </Col>
                    <Col md={5}>
                        <div className="d-flex mt-5">
                            <div style={{ display: "grid", marginTop: "40px", marginLeft: "50px" ,height:"40px" }}>
                                <a className="text-white text-decoration-none" href="/">Home</a>
                                <a className="text-white text-decoration-none" href="/About">About Us</a>
                                <a className="text-white text-decoration-none" href="/Safety">Safety</a>
                                <a className="text-white text-decoration-none" href="/Careers">Careers</a>
                                <a className="text-white text-decoration-none" href="/Privacy" >Privacy Policy</a>
                            </div>
                            <div style={{ display: "grid", marginTop: "15px", marginLeft: "80px" ,height:"50px" }}>
                                <a className="text-white text-decoration-none" href="#">Customer Terms - Bike Taxi</a>
                                <a className="text-white text-decoration-none" href="#">Customer Terms - Cabs and Auto</a>
                                <a className="text-white text-decoration-none" href="#">Corporate Affairs</a>
                            </div>
                            <div style={{ display: "grid", marginTop: "px", marginLeft: "80px",marginBottom:"15px"  }}>
                                <a className="text-white text-decoration-none" href="#" >Captain Terms - Bike Taxi</a>
                                <a className="text-white text-decoration-none" href="#" >Captain Terms - Cabs and Auto</a>
                                <a className="text-white text-decoration-none" href="/Blog">Blog</a>
                                <a className="text-white text-decoration-none" href="/Press">Press</a>
                            </div>
                        </div>
                    </Col>
                    <Col md={3}>
                        <div className="w-75" style={{ marginLeft: "50px" }}>
                            <h6 className="text-white fw-bold  mt-5 ms-5">Follow Us</h6><br></br>
                            <div className="d-flex justify-content-center gap-4" >

                                <a className="text-white fs-4" href="https://facebook.com"><i className="bi bi-facebook"></i></a>
                                <a className="text-white fs-4" href="https://twitter.com"><i className="bi bi-twitter"></i></a>
                                <a className="text-white fs-4" href="https://linkedin.com"><i className="bi bi-linkedin"></i></a>
                                <a className="text-white fs-4" href="https://instagram.com"><i className="bi bi-instagram"></i></a>
                            </div>
</div>
                        
                        
                    </Col>
                </Row>
                
            </Container>
            <div>
                <p className="mt-4 fs-6 " style={{color:" rgba(164, 162, 159, 1)",marginLeft:"580px"}}>© 2025 Roppen Transportation. All rights reserved.</p>
            </div>
        </footer>
    )
}
export default footer;