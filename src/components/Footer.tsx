import Logo from "../assets/tag.png"
import "./components-css/footer.css"

export default function Footer() {
    return (
        <>
        <footer className="footer">
            <article className="footer-article">
                <p>Storgatan 1</p>
                <p>071233456789</p>
                <p>shopping@mail.se</p>
            </article>
            <address className="footer-address">
            <p>2025 &copy; Shopping Site AB</p>
            </address>
            <article className="footer-article">
            <img src={Logo} alt="Logo" />
            </article>
        </footer>
        </>
    )
}