import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header>
      <nav>
        <Link to="/">Home</Link>&nbsp;&nbsp;&nbsp;&nbsp;
        <Link to="/about">About Us</Link>&nbsp;&nbsp;&nbsp;&nbsp;
        <Link to="/myplants">Add My Plants</Link>
      </nav>
    </header>
  )
}