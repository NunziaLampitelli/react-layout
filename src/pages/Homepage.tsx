import "./pages-css/homepage.css"
import { Link } from "react-router-dom"

export default function Homepage() {
    return (
        <>
        <div className="homepage-container">
            <article className="homepage-article">
            <h1>Welcome to the best clothing site!</h1>
            <p>
                Here you can find all the latest fashion products from the whole world.
                
            </p>
            <p className="p">Enjoy your shopping with us!</p>
            </article>
            <article className="homepage-article">
            <Link to="/shirts" className="explore-btn">Start exploring</Link>
            </article>
        </div>
        </>
    )
}