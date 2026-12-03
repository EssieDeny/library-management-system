import { Link, useNavigate } from "react-router-dom";
import { useReadingList } from "../context/ReadingListContext";

export default function Navbar() {
  const { readingList } = useReadingList();
  const navigate = useNavigate();
  const token = localStorage.getItem("access_token");

  function handleLogout() {
    localStorage.removeItem("access_token");
    localStorage.removeItem("user");
    navigate("/login");
  }

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">Library</Link>
      <div className="navbar-links">
        <Link to="/">Books</Link>
        <Link to="/spaces/book">Book a space</Link>
        <span>Reading list: {readingList.length}</span>
        {token ? (
          <button type="button" onClick={handleLogout}>Log out</button>
        ) : (
          <>
            <Link to="/login">Log in</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
