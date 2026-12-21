import { USERS } from "../../data/users";
import UserCard from "../userCard";
import styles from "./userList.module.css";

const UsersList = () => {
  return (
    <div className={styles.list}>
      {USERS.map((item) => (
        <UserCard key={item.email} user={item} />
      ))}
    </div>
  );
};
export default UsersList;
