import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const initialState = {
  students: [],
  loading: false,
  error: null,
};

// export const fetchStudents = createAsyncThunk('students/fetch', async () => {
//   const response = await fetch('https://jsonplaceholder.typicode.com/users');
//   return await response.json();
// });
export const fetchStudents = createAsyncThunk('students/fetch', async () => {
  return [
    { id: 1, name: "John Doe", email: "john@example.com", phone: "1234567890" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", phone: "0987654321" },
  ];
});

const studentSlice = createSlice({
  name: 'students',
  initialState,
  reducers: {
    addStudent: (state, action) => {
      const newStudent = { ...action.payload, id: Date.now() };
      state.students.push(newStudent);
    },
    deleteStudent: (state, action) => {
      state.students = state.students.filter(student => student.id !== action.payload);
    },
    updateStudent: (state, action) => {
      const index = state.students.findIndex(s => s.id.toString() === action.payload.id);
      if (index !== -1) {
        state.students[index] = action.payload;
      }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchStudents.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStudents.fulfilled, (state, action) => {
        state.loading = false;
        state.students = action.payload;
      })
      .addCase(fetchStudents.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { addStudent, deleteStudent, updateStudent } = studentSlice.actions;
export default studentSlice.reducer;