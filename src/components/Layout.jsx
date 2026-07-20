import Nav from "./Nav.jsx";
import Footer from "./Footer.jsx";

export default function Layout({ children }) {
  return (
    <div className="fgai-root">
      <Nav />
      {children}
      <Footer />
    </div>
  );
}
