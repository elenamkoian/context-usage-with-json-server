import { useContext } from "react"
import { UserContext } from "../context/user-context";
import { UserItem } from "./user-item";

export const UserList = () => {
  const { users } = useContext(UserContext);

  return <div className="col-md-8">
    <h2>UserList</h2>
    <div>
      {
        users.map(user => <UserItem key={user.id} user={user} />)
      }
    </div>
  </div>
}