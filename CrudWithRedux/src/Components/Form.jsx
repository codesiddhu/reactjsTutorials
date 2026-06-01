import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { createTask, updateTask } from "../APicalls/Apicalls";

const Form = () => {
  const singleUser = useSelector((state) => state.users.singleUser);

  const dispatch = useDispatch();

  const [taskDetails, setDetails] = useState({
    task: "",
    description: "",
  });

  const { task, description } = taskDetails;

  useEffect(() => {
    if (singleUser?.id) {
      setDetails({
        task: singleUser.task || "",
        description: singleUser.description || "",
      });
    }
  }, [singleUser]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!task.trim() || !description.trim()) {
      alert("Please fill all fields");
      return;
    }

    if (singleUser?.id) {
      dispatch(
        updateTask({
          id: singleUser.id,
          data: taskDetails,
        })
      );
    } else {
      dispatch(createTask(taskDetails));
    }

    setDetails({
      task: "",
      description: "",
    });
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <h1>Task Manager</h1>

        <aside>
          <label htmlFor="task">Task</label>
          <input
            type="text"
            id="task"
            placeholder="Create Task"
            name="task"
            value={task}
            onChange={handleChange}
          />
        </aside>

        <aside>
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            placeholder="Enter The Task Description"
            value={description}
            onChange={handleChange}
          />
        </aside>

        <aside>
          <button type="submit">
            {singleUser?.id ? "Update Task" : "Create Task"}
          </button>
        </aside>
      </form>
    </div>
  );
};

export default Form;