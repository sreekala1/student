import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchStudents, deleteStudent } from './redux/studentSlice';
import { Link } from 'react-router-dom';

const App = () => {
  const dispatch = useDispatch();
  const { students, loading, error } = useSelector((state) => state.students);

  useEffect(() => {
    dispatch(fetchStudents());
  }, [dispatch]);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      dispatch(deleteStudent(id));
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h1>Student List</h1>
      <Link to="/add">Add Student</Link>
      <ul>
        {students.map((student) => (
          <li key={student.id}>
            {student.name} - {student.email}
            <Link to={`/student/${student.id}`}> View </Link>
            <button onClick={() => handleDelete(student.id)}>Delete</button>
            <Link to={`/edit/${student.id}`}> Edit </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;