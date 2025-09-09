import { useContext } from "react"
import { UserContext } from "../context/user-context"

export const UserItem = ({ user }) => {
  const { onDelete, onSalaryChange } = useContext(UserContext);

  return <div className="col-md-10 alert bg-warning m-2">
    <p>{user.name} | {user.age} year's old | {user.level} | SALARY is {user.salary}AMD</p>
    <button
      onClick={() => onDelete(user.id)}
      className="btn btn-dark btn-sm mx-2"
    >
      Delete
    </button>
    <button
      className="btn btn-light btn-sm mx-2"
      onClick={() => onSalaryChange(user.id, "up")}
    >
      Salary UP
    </button>
    <button
      className="btn btn-light btn-sm mx-2"
      disabled={!user.salary}
      onClick={() => onSalaryChange(user.id, "down")}
    >
      Salary DOWN
    </button>
  </div>
}