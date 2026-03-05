import React, { useState } from "react";
import Counter from "./Counter";

function StudentCard({ name, major, image }) {
    const [count, setCount] = useState(0);

    const increaseCount = () => setCount(count + 1);

    return (
        <div
            className="card text-center p-3"
            style={{
                width: "22rem",
                margin: "auto",
                backgroundColor: "rgba(220, 220, 220, 0.1)",
                color: "white",
                borderRadius: "25px",
            }}
        >
            <img
                src={image}
                className="card-img-top"
                alt={name}
                style={{
                    width: "100%",
                    height: "20rem",
                    objectFit: "cover",
                    borderRadius: "8px",
                    marginBottom: "10px",
                }}
            />

            <div className="card-body">
                <h5 className="card-title">{name}</h5>
                <p className="card-text text-light">{major}</p>
                <Counter count={count} increment={increaseCount} />
            </div>
        </div>
    );
}

export default StudentCard;