import baseUrl from "../Utilities/Utilities";
import { createAsyncThunk } from "@reduxjs/toolkit";
export let createTask  = createAsyncThunk('tasks/createTask', async (data) => {
    let  response = await fetch(baseUrl, {
        method: 'POST',
        headers: {  
            "content-type": "application/json"

        },
        body: JSON.stringify(data)
    })
    let result = await response.json();
    return result;

});

export let fetchTasks = createAsyncThunk('tasks/fetchTasks', async () => {
    let response = await fetch(baseUrl);
    let result = await response.json();
    return result;
});

export let deleteTask = createAsyncThunk('tasks/deleteTask', async (id) => {
    await fetch(`${baseUrl}/${id}`, {
        method: 'DELETE'
    })
    return id;
});

export let updateTask = createAsyncThunk('tasks/updateTask', async ({id, data}) => {
    let response = await fetch(`${baseUrl}/${id}`, {
        method: 'PUT',
        headers: {
            "content-type": "application/json"
        },
        body: JSON.stringify(data)
    })
    let result = await response.json();
    return result;
});