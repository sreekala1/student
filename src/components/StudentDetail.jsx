import React from 'react';
import { useLoaderData, useNavigate } from 'react-router-dom';

const StudentDetail = () => {
  const student = useLoaderData();
  const navigate = useNavigate();

  return (
    <div>
      <h2>Student Detail</h2>
      <p><strong>Name:</strong> {student.name}</p>
      <p><strong>Email:</strong> {student.email}</p>
      <p><strong>Phone:</strong> {student.phone}</p>
      <button onClick={() => navigate('/')}>Back to List</button>
    </div>
  );
};

export default StudentDetail;