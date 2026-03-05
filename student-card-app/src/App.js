import React, { useState } from "react";
import StudentCard from "./StudentCard";
import "bootstrap/dist/css/bootstrap.min.css";
import { Carousel } from "react-bootstrap";

import AhmadImg from "./images/ahmad.jpg";
import SaraImg from "./images/sara.jpg";
import OmarImg from "./images/omar.jpg";

function App() {
    const [index, setIndex] = useState(0);

    const students = [
        { name: "Ahmad", major: "Computer Science", image: AhmadImg },
        { name: "Sara", major: "Software Engineering", image: SaraImg },
        { name: "Omar", major: "Information Technology", image: OmarImg },
    ];

    const prevSlide = () => setIndex(index === 0 ? students.length - 1 : index - 1);
    const nextSlide = () => setIndex(index === students.length - 1 ? 0 : index + 1);

    return (
        <div
            className="min-vh-100 d-flex flex-column align-items-center pt-5"
            style={{ backgroundColor: "#1e1e1e" }}
        >
            <h1 className="text-light mb-1">Saad Aghbar</h1>
            <p className="text-secondary mb-4">12429711</p>

            <div
                className="d-flex flex-column align-items-center"
                style={{ width: "26rem" }}
            >
                <div style={{ width: "100%" }}>
                    <Carousel
                        activeIndex={index}
                        onSelect={setIndex}
                        controls={false}
                        indicators={false}
                        interval={null}
                    >
                        {students.map((student, idx) => (
                            <Carousel.Item key={idx}>
                                <StudentCard {...student} />
                            </Carousel.Item>
                        ))}
                    </Carousel>
                </div>

                <div className="d-flex justify-content-center align-items-center mt-3">
                    <button
                        className="btn btn-dark me-2 d-flex justify-content-center align-items-center"
                        onClick={prevSlide}
                        style={{ width: "35px", height: "35px", borderRadius: "50%", padding: 0 }}
                    >
                        &#8592;
                    </button>

                    <div className="d-flex">
                        {students.map((_, idx) => (
                            <div
                                key={idx}
                                onClick={() => setIndex(idx)}
                                style={{
                                    width: "10px",
                                    height: "10px",
                                    borderRadius: "50%",
                                    backgroundColor: idx === index ? "white" : "gray",
                                    margin: "0 5px",
                                    cursor: "pointer",
                                }}
                            />
                        ))}
                    </div>

                    <button
                        className="btn btn-dark ms-2 d-flex justify-content-center align-items-center"
                        onClick={nextSlide}
                        style={{ width: "35px", height: "35px", borderRadius: "50%", padding: 0 }}
                    >
                        &#8594;
                    </button>
                </div>
            </div>
        </div>
    );
}

export default App;