import { UserList } from "./components/user-list";
import { AddUser } from "./components/add-user";
import { UserProvider } from "./context/provider";

export default function App() {
  return <div className="row container">
    <UserProvider>
      <UserList />
      <AddUser />
    </UserProvider>
  </div>
}