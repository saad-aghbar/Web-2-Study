import React from "react";

function Counter({ count, increment }) {
    return (
        <div className="text-center mt-2">
            <h5 className="text-light">Count: {count}</h5>
            <button
                className="btn btn-secondary"
                onClick={increment}
                style={{
                    backgroundColor: "gray",
                    color: "white",
                    borderRadius: "8px",
                    padding: "8px 16px",
                    fontSize: "16px",
                    marginTop: "10px",
                }}
            >
                Increase
            </button>
        </div>
    );
}

export default Counter;