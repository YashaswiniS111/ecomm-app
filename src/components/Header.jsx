import { Link, Navigate, useNavigate } from "react-router-dom";

function Header(){
    const name=localStorage.getItem("username");
    const Navigate=useNavigate();
    // const handlelogout=()=>{
    // localStorage.clear();
    // Navigate("/");
    // }
    const handlelogout=()=>{
        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("username");
        localStorage.removeItem("cart");
        Navigate("/");
    }
    return(
        <>
        <header>
        <h1>🛍️ KL University Shop</h1>
        
       
        <nav class="col">
            <Link to="/">Home</Link>
            <Link to="/product1">Products</Link>
            <Link to="/cart">Cart</Link>
        </nav>
         <div id="user-display">
            {name ?`welcome,${name}` :""}
            </div> 
            {name? <button className="logout" onClick={handlelogout}>Logout</button> : null}
            
        </header>
        </>
    )
}
export default Header