import { Link, Links } from "react-router-dom";

export default function Navbar() {
    return(
        <nav className="navbar">
            <div className='navbar-container'>
                <Link to="/" className="navbar-brand">
                   YourShopHub
                </Link>
                <div className='navbar-links'>
                    <Link to="/" className="navbar-link"> Home </Link>
                    <Link to="/auth" className='navbar-link'> Cart</Link>
                    <div className="navbar-auth">
                     <div className="navbar-auth-links">
                            <Link to="/auth" className="btn btn-secondary"> login </Link>
                            <Link to="/auth" className="btn btn-primary">signup</Link>
                     </div>

                    </div>

                </div>
            </div>
        </nav>
    )
}