import React, { useState } from 'react';
import './App.css';

function App() {

    // State to store password
    const [password, setPassword] = useState("");

    // State to store validation message
    const [message, setMessage] = useState("");

    // Function to check password
    const checkPassword = () => {

        if (password.length >= 8 &&
            /[A-Z]/.test(password) &&
            /[0-9]/.test(password)) {

            setMessage("Valid Password!");

        } else {

            setMessage("Invalid Password!");
        }
    };

    return (
        <div className="container">

            <h1>Password Validation</h1>

            <p>Enter your password</p>

            <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <button onClick={checkPassword}>
                Check Password
            </button>

            <h3>{message}</h3>

            <p className="info">
                Password must contain:
                <br />
                • At least 8 characters
                <br />
                • One uppercase letter
                <br />
                • One number
            </p>

        </div>
    );
}

export default App;