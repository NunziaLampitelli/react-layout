import Shirt1 from "../assets/shirt1.jpg"
import Shirt2 from "../assets/shirt2.jpg"
import Shirt3 from "../assets/shirt3.jpg"
import "./pages-css/shirts.css"

export default function Shirts() {
  return (
    <>
      <div className="shirts-container">

        <article className="shirts-article">
          <img src={Shirt1} alt="" />
          <p>Modern</p>
        </article>
        <article className="shirts-article">
          <img src={Shirt2} alt="" />
          <p>Elegant</p>
        </article>
        <article className="shirts-article">
          <img src={Shirt3} alt="" />
          <p>Casual</p>
        </article>
      </div>
    </>
  );
}
