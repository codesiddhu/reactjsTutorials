import { createSlice } from "@reduxjs/toolkit";
import { createTask,deleteTask,updateTask,fetchTasks } from "../APicalls/Apicalls";
const initialState = {
    tasks: [],
    loading: false,
    error: null,
    singleUser: ""
}
const CrudSlice  = createSlice({
   name:"CrudSlice",
    initialState,
    reducers:{
        updateSingleUser:(state, action) => {
            state.singleUser = action.payload;
        }
    },
    extraReducers: (builder) => {
        builder.addCase(createTask.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
        builder.addCase(createTask.fulfilled, (state, action) => {
            state.loading = false;
            state.tasks.push(action.payload);
        })
        builder.addCase(createTask.rejected, (state, action) => {
            state.loading = false;
            state.error = action.error.message;
        })

         builder.addCase(fetchTasks.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(fetchTasks.fulfilled, (state, action) => {
            state.loading = false;
            state.tasks = action.payload;
        }
        );
        builder.addCase(fetchTasks.rejected, (state, action) => {
            state.loading = false;
            state.error = action.error.message;
        });

        builder.addCase(deleteTask.pending, (state) => {
            state.loading = true;
            state.error = null;
        }); 
        builder.addCase(deleteTask.fulfilled, (state, action) => {
            state.loading = false;
            state.tasks = state.tasks.filter(task => task.id !== action.payload);
        });
        builder.addCase(deleteTask.rejected, (state, action) => {
            state.loading = false;
            state.error = action.error.message;
        }
        );
        builder.addCase(updateTask.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        
        builder.addCase(updateTask.fulfilled, (state, action) => {
            state.loading = false;
            const index = state.tasks.findIndex(task => task.id === action.payload.id);
            if (index !== -1) {
                state.tasks[index] = action.payload;
            }
        });
        builder.addCase(updateTask.rejected, (state, action) => {
            state.loading = false;
            state.error = action.error.message;
        });
    }
});

export const {updateSingleUser} = CrudSlice.actions;
export default CrudSlice.reducer;