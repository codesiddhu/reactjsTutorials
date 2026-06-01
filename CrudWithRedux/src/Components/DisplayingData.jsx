import { fetchTasks, deleteTask } from "../APicalls/Apicalls";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { updateTask } from "../APicalls/Apicalls";
const DisplayingData = () => {
  const tasks = useSelector((state) => state.users.tasks);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  const handleDelete = (id) => {
    dispatch(deleteTask(id));
  };

  return (
    <div>
      {tasks?.map((item) => (
        <div key={item.id}>
          <h3>{item.task}</h3>
          <p>{item.description}</p>

          <button onClick={() => handleDelete(item.id)}>

            Delete
          </button>
          <button onClick={() => updateTask({id: item.id, data: item})}>
            Update
          </button>
        </div>
      ))}
    </div>
  );
};

export default DisplayingData;