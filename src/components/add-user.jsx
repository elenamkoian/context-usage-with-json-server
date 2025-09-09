import { useContext } from "react";
import { useForm } from "react-hook-form"
import { UserContext } from "../context/user-context";

export const AddUser = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const { onAdd } = useContext(UserContext);

  const handleFormSubmit = (data) => {
    onAdd(data);
    reset();
  }

  return <div className="col-md-4">
    <h2>Add User</h2>
    <form onSubmit={handleSubmit(handleFormSubmit)}>
      <div >
        <label>Name</label>
        <input
          className="form-control"
          {...register("name", { required: "Please fill in the input" })}
        />
        {errors.name && <p className="text-danger">{errors.name.message}</p>}
      </div>
      <div>
        <label>Age</label>
        <input
          className="form-control"
          {...register("age", { setValueAs: p => +p })}
        />
      </div>
      <div>
        <label>Level</label>
        <select
          className="form-control"
          {...register("level")}
        >
          <option></option>
          <option>Junior</option>
          <option>Middle</option>
          <option>Senior</option>
        </select>
      </div>
      <div>
        <button className="btn btn-outline-success btn-sm my-2">Save</button>
      </div>
    </form>
  </div>
}