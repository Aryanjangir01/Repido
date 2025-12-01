import { Container, Row, Col } from "react-bootstrap";
import './Contact.css';
import { useState } from "react";
function Contact() {

    const [option, setoption] = useState("")
    const select = (e) => {
        setoption(e.target.value)
    }

    return (
        <Container className="w-75 ">
            <Row>
                <Col md={7} className="me-3">
                    <div style={{ marginTop: "150px" }}>
                        <h1 className="fw-bold" style={{ fontSize: "50px" }}>You can find us here</h1>
                        <p className="mt-4" style={{ fontSize: "23px", fontWeight: "200" }}>Find help for your queries here:</p>
                    </div>
                    <div className="mt-5">
                        <label>Name<sup>*</sup></label><br></br>
                        <div className=" mt-2 ps-2 rounded border"><input className="w-100 border-0 " style={{ height: "50px", fontSize: "12px" }} type="text" placeholder="Enter your name"></input> </div><br></br>
                        <label className="mt-3">Email Address<sup>*</sup></label><br></br>
                        <div className=" mt-2 ps-2 rounded border"> <input className="w-100  border-0  " style={{ height: "50px", fontSize: "12px" }} type="email" placeholder="Enter your email"></input></div><br></br>
                        <label className="mt-3" >Mobile Number<sup>*</sup></label><br></br>
                        <div className=" mt-2 ps-2 rounded border"><input className="w-100  border-0" style={{ height: "50px", fontSize: "12px" }} type="tel" placeholder="Enter your mobile number"></input></div><br></br>
                        <label className="mt-4">You are a<sup>*</sup></label><br></br>
                        <div className=" mt-2 ps-2 rounded border">
                            <select onChange={select} className="w-100  border-0" style={{ height: "50px", fontSize: "12px" }}>
                                <option onChange={select}>-select-</option>
                                <option value="Caption" >Caption</option>
                                <option value="Customer" >Customer</option>
                            </select></div>
                        {option == "Caption" && (<div>
                            <label className="mt-5">Select Query <sup>*</sup></label><br></br>
                            <div className=" mt-2 ps-2 rounded border">
                                <select className="w-100  border-0" style={{ height: "50px", fontSize: "12px" }}>
                                    <option>-select-</option>
                                    <option>Driver Behaviour</option>
                                    <option>Account Activation/Deactivation Request</option>
                                    <option>Driver Appreciation</option>
                                    <option>Ride Fare Related</option>
                                    <option>Collaboration</option>
                                    <option>Ride Payment Related</option>
                                    <option>Unable to Login</option>
                                    <option>Unable to request ride</option>
                                    <option>Other</option>
                                </select>

                            </div>
                        </div>)}
                        {option == "Customer" && (<div>
                            <label className="mt-5">Select Query <sup>*</sup></label><br></br>
                            <div className=" mt-2 ps-2 rounded border"><select className="w-100  border-0" style={{ height: "50px", fontSize: "12px" }}>
                                <option>-select-</option>
                                <option>How to join Rapido as a Driver</option>
                                <option>Driver Account Activation Request</option>
                                <option>Driver Account Deactivation Request</option>
                                <option>Document Change Request</option>
                                <option>Mobile Number change Request</option>
                                <option>Unable to Login to Rapido Driver Account</option>
                                <option>I need help to register as a captain</option>
                                <option>Other</option>
                            </select>
                            </div>
                        </div>)}
                        <label className="mt-5">Comment <sup>*</sup></label>
                        <div className="mt-2">
                            <textarea className="w-100 p-2 rounded border" style={{ height: "200px", fontSize: "12px" }} placeholder="Enter your Comment"></textarea>
                        </div>
                        <div>
                            <button className="mt-4 w-100 rounded border justify-content-center fw-bold" style={{ height: "50px", fontSize: "16px", backgroundColor: " rgb(254, 205, 46)" }} type="submit">Submit</button>
                        </div>
                    </div>
                </Col>
                <Col md={4} className="ms-3">
                    <div style={{ marginTop: "150px", marginLeft: "230px" }}>
                        <img src={"y_p.svg"}></img>
                    </div>
                    <div className="mt-2" style={{ marginLeft: "40px" }}>
                        <h6 className="fw-bold">Registered Office Address:</h6>
                        <p>Roppen Transportation Services Pvt Ltd, 3rd Floor, Sai Prithvi Arcade, Megha Hills, Sri Rama Colony, Madhapur, Hyderabad - 500081.</p>
                        <p>CIN:U52210TG2015PTC097115</p>
                    </div>
                    <div className="mt-5" style={{ marginLeft: "40px" }}>
                        <h6 className="fw-bold">City Office:</h6>
                        <p>Roppen Transportation Services Pvt Ltd, #148, 1st Floor, SLV Nilaya, 5th Main 80ft road, HSR Layout 7th Sector, Bangalore 560102.</p>
                    </div>
                    <div className="mt-5" style={{ marginLeft: "40px" }}>
                        <h6 className="fw-bold">Corporate Office:</h6>
                        <p>
                            Mantri Commercio - Spatium Tower A, Sy No 51/2, 51/3, 51/4, Of Devarabeesanahalli Village And Hjem 39/5 Of Kariyammana Agrahara Village Varthur Hobli, Bangalore East Taluk, Bangalore.
                        </p>
                    </div>
                </Col>
            </Row>
        </Container>
    )
}
export default Contact;
