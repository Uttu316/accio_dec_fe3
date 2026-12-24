import BannerController from "../../components/bannerController";
import Counter from "../../components/counter";
import Footer from "../../components/footer";
import Header from "../../components/header";
import TodoList from "../../components/todoList";
import UsersList from "../../components/userlist";

function PracticePage() {
  return (
    <div>
      <Header />
      <UsersList />
      <Counter />
      <TodoList />
      <BannerController />
      <Footer />
    </div>
  );
}

export default PracticePage;
