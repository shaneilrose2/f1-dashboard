import React from "react";
import logo from './assets/F1.png'
import './navbar.css';

function NavBar () {

    return (
        <nav className="navbar">
            <div className="nav-left">
                <div>
                    <img src={logo} alt="f1 logo"/>
                    <p>L➿P</p>
                </div>
            </div>
            <div className="nav-right">
                <ul className="nav-links">
                    <li><a href="/">Home</a></li>
                    <li><a href="/">Drivers</a></li>
                    <li><a href="/">Constructors</a></li>
                    <li><a href="/">About</a></li>
                </ul>
            </div>
            

        </nav>
    )
}
export default NavBar