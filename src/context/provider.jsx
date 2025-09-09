import { useState, useEffect } from "react"
import { UserContext}  from "../context/user-context"
import axios from "axios"

export const UserProvider = ({ children }) => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
    .get("http://localhost:4008/users")
    .then(response => setUsers(response.data))
  }, [])

  const handleDelete = (id) => {
    axios
      .delete(`http://localhost:4008/users/${id}`)
      .then(response => setUsers(users.filter(user => user.id !== response.data.id)))
  }

  const handleAdd = (user) => {
    axios
      .post("http://localhost:4008/users", {...user, salary: 100000 } )
      .then(response => setUsers([...users, response.data]))
  }

  const handleSalaryChange = (id, type) => {
    const foundUser = users.find(user => user.id === id);
    const updated = {
      ...foundUser,
      salary: type === "up" ? foundUser.salary + 10000 : foundUser.salary - 10000
    }

    axios
      .patch(`http://localhost:4008/users/${id}`, updated)
      .then(response => setUsers(users.map(user => user.id === id ? response.data : user)));
  }

  return (
    <UserContext.Provider
      value={{
        users,
        onDelete: handleDelete,
        onAdd: handleAdd,
        onSalaryChange: handleSalaryChange
      }}
    >
      {children}
    </UserContext.Provider>
  )
}