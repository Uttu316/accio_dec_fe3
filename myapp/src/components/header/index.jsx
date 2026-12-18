import logo from "../../assets/react.svg";

const Header = () => {
  return (
    <header className="app_header">
      <div className="app_logo_box">
        <img className="app_logo" src={logo} alt="logo" />
        <h1 className="app_title">My App</h1>
      </div>

      <nav className="app_navbar">
        <a href="#">Contact</a>
        <a href="#">About</a>
      </nav>
    </header>
  );
};
export default Header;
