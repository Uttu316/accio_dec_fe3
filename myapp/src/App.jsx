import "./App.css";
import Footer from "./components/footer";
import Header from "./components/header";

function App() {
  let fname = "Utkarsh";
  let lname = "Gupta";
  const getCompanyName = () => {
    return "Accio Job";
  };
  const user = {
    name: "Ansh",
    city: "Pune",
    country: "India",
  };

  const isEligible = false;
  const userAge = 17;
  return (
    <div>
      <Header />
      <h1>Welcome to React</h1>
      <h2>By - {fname + " " + lname}</h2>
      {2 + 2}
      {getCompanyName()}
      {isEligible && <h3>You can Party</h3>}
      {userAge > 18 ? <h3>You can Vote</h3> : <h3>You should Study</h3>}
      <ul>{[<li>A</li>, <li>B</li>, <li>C</li>]}</ul>
      {user.name}
      {user.city}
      {user.country}
      <Footer />
    </div>
  );
}

export default App;
