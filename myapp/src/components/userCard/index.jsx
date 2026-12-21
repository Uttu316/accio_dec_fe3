import styles from "./userCard.module.css";
import {
  MdOutlineLocationCity as CityIcon,
  MdLocalPhone as PhoneIcon,
  MdEmail as EmailIcon,
} from "react-icons/md";
import { FaFemale as FemaleIcon, FaMale as MaleIcon } from "react-icons/fa";

const UserCard = ({ user }) => {
  return (
    <div className={styles.card}>
      <div className={styles.avatarWrapper}>
        <img className={styles.avatar} src={user.avatar} alt={user.name} />
      </div>
      <div className={styles.info}>
        <p className={styles.name}>{user.name}</p>
        <p className={styles.bio}>{user.bio}</p>
        <p className={styles.meta}>
          <CityIcon />
          {user.city}
        </p>
        <p className={styles.meta}>
          {user.gender === "male" ? <MaleIcon /> : <FemaleIcon />}
          {user.gender}
        </p>
        <p className={styles.contact}>
          <span>
            <EmailIcon />
            {user.email}
          </span>
          <span>
            <PhoneIcon />
            {user.phone}
          </span>
        </p>
      </div>
    </div>
  );
};

export default UserCard;
