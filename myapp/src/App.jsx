import "./App.css";
import Counter from "./components/counter";
import Footer from "./components/footer";
import Header from "./components/header";
import TodoList from "./components/todoList";
import UsersList from "./components/userlist";

function App() {
  return (
    <div>
      <Header />
      <UsersList />
      <Counter />
      <TodoList />
      <Footer />
    </div>
  );
}

export default App;
