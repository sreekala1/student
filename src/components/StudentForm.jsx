import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addStudent, updateStudent } from '../redux/studentSlice';
import { useNavigate, useLoaderData, useParams } from 'react-router-dom';

const StudentForm = () => {
  const { id } = useParams();
  const student = useLoaderData();
  const isEdit = Boolean(id);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });

  useEffect(() => {
    if (isEdit && student) {
      setFormData({ ...student });
    }
  }, [isEdit, student]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      alert('Name and Email are required');
      return;
    }
    if (isEdit) {
      dispatch(updateStudent({ id, ...formData }));
    } else {
      dispatch(addStudent(formData));
    }
    navigate('/');
  };

  return (
    <div>
      <h2>{isEdit ? 'Edit' : 'Add'} Student</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Full Name" required />
        <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email" required />
        <input type="text" name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone" />
        <button type="submit">Save</button>
      </form>
    </div>
  );
};

export default StudentForm;