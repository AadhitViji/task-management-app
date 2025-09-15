import React, { createContext, useContext, useReducer } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const TaskContext = createContext();

const taskReducer = (state, action) => {
  switch (action.type) {
    case 'GET_TASKS':
      return {
        ...state,
        tasks: action.payload,
        loading: false
      };
    case 'ADD_TASK':
      return {
        ...state,
        tasks: [action.payload, ...state.tasks],
        loading: false
      };
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task._id === action.payload._id ? action.payload : task
        ),
        loading: false
      };
    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter(task => task._id !== action.payload),
        loading: false
      };
    case 'SET_LOADING':
      return {
        ...state,
        loading: true
      };
    case 'TASK_ERROR':
      return {
        ...state,
        error: action.payload,
        loading: false
      };
    case 'CLEAR_TASKS':
      return {
        ...state,
        tasks: [],
        loading: false
      };
    default:
      return state;
  }
};

export const TaskProvider = ({ children }) => {
  const initialState = {
    tasks: [],
    loading: false,
    error: null
  };

  const [state, dispatch] = useReducer(taskReducer, initialState);

  // Get all tasks
  const getTasks = async (filters = {}) => {
    dispatch({ type: 'SET_LOADING' });
    
    try {
      const params = new URLSearchParams();
      if (filters.status && filters.status !== 'all') params.append('status', filters.status);
      if (filters.priority && filters.priority !== 'all') params.append('priority', filters.priority);
      if (filters.search) params.append('search', filters.search);

      const res = await axios.get(`/api/tasks?${params.toString()}`);
      dispatch({
        type: 'GET_TASKS',
        payload: res.data.data
      });
    } catch (err) {
      dispatch({
        type: 'TASK_ERROR',
        payload: err.response?.data?.message || 'Error fetching tasks'
      });
      toast.error('Error fetching tasks');
    }
  };

  // Add task
  const addTask = async (taskData) => {
    dispatch({ type: 'SET_LOADING' });
    
    try {
      const res = await axios.post('/api/tasks', taskData);
      dispatch({
        type: 'ADD_TASK',
        payload: res.data.data
      });
      toast.success('Task created successfully!');
      return true;
    } catch (err) {
      const errors = err.response?.data?.errors || [{ msg: err.response?.data?.message || 'Error creating task' }];
      errors.forEach(error => toast.error(error.msg));
      dispatch({
        type: 'TASK_ERROR',
        payload: err.response?.data?.message || 'Error creating task'
      });
      return false;
    }
  };

  // Update task
  const updateTask = async (id, taskData) => {
    dispatch({ type: 'SET_LOADING' });
    
    try {
      const res = await axios.put(`/api/tasks/${id}`, taskData);
      dispatch({
        type: 'UPDATE_TASK',
        payload: res.data.data
      });
      toast.success('Task updated successfully!');
      return true;
    } catch (err) {
      dispatch({
        type: 'TASK_ERROR',
        payload: err.response?.data?.message || 'Error updating task'
      });
      toast.error('Error updating task');
      return false;
    }
  };

  // Delete task
  const deleteTask = async (id) => {
    dispatch({ type: 'SET_LOADING' });
    
    try {
      await axios.delete(`/api/tasks/${id}`);
      dispatch({
        type: 'DELETE_TASK',
        payload: id
      });
      toast.success('Task deleted successfully!');
      return true;
    } catch (err) {
      dispatch({
        type: 'TASK_ERROR',
        payload: err.response?.data?.message || 'Error deleting task'
      });
      toast.error('Error deleting task');
      return false;
    }
  };

  // Clear tasks (for logout)
  const clearTasks = () => {
    dispatch({ type: 'CLEAR_TASKS' });
  };

  return (
    <TaskContext.Provider
      value={{
        tasks: state.tasks,
        loading: state.loading,
        error: state.error,
        getTasks,
        addTask,
        updateTask,
        deleteTask,
        clearTasks
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTask = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTask must be used within a TaskProvider');
  }
  return context;
};
