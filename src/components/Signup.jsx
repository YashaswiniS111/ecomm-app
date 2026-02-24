import { useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import { useState } from "react";

function Signup() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const handleSignup=()=>{
        if(!username || !password){
            alert("Please fill in all fields");
            return;
        }
        const users = JSON.parse(localStorage.getItem("users")) || [];
        const userExists = users.find(user => user.username === username);
        if(userExists){
            alert("Username already exists");
            return;
        }
        users.push({ username, password });
        localStorage.setItem("users", JSON.stringify(users));
        alert("Signup successful! Please login.");
        navigate("/login");
    }
    return (
        <>
        <Header/>
        <div className="signup-container">
            <h2>Sign up</h2>
            <form className="signup-form">
                <label>Username:</label>
                <input type="text" placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required />
                <br /><br />
                <label>Password:</label>
                <input type="password" placeholder="Password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required /><br></br><br></br>
                <div style={{textAlign:"center"}}>
                <button type="submit" onClick={handleSignup} >Sign up</button>
                </div>
            </form>
        </div>
        <Footer />
        </>
    );
}
export default Signup;