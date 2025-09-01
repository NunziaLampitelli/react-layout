import Logo from '../assets/tag.png'
import { Link } from 'react-router-dom'
import "./components-css/header.css"
export default function Header() {
    return (
        <>
        <header className="header">
            <article>
            <img src={Logo} alt="logo" />
            </article>

            <article>
            <h1>Shopping site</h1>
            </article>
            
            <nav className='header-navbar'>
            <Link to="/shirts">Shirts</Link>
            <Link to="/jeans">Jeans</Link>
            </nav>
        </header>
        </>
    )
}