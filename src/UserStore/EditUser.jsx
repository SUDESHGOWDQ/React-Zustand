import React, { useState, useEffect } from 'react';
import { useUserStore } from './store';
import { useNavigate, useParams } from 'react-router-dom';

const EditUser = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
  });

  const { id } = useParams();
  const { users, updateUser, fetchUsers } = useUserStore();
  const navigate = useNavigate();

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  useEffect(() => {
    if (users.length > 0) {
      const user = users.find((u) => u.id.toString() === id.toString());
      if (user) {
        setFormData({
          name: user.name,
          email: user.email,
        });
      }
    }
  }, [id, users]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email) {
      alert('Please fill in all fields');
      return;
    }

    try {
      await updateUser(id, formData);
      alert('User updated successfully!');
      navigate('/');
    } catch (error) {
      alert('Failed to update user');
    }
  };

  return (
    <div className="form-container">
      <h1>Edit User</h1>
      <form onSubmit={handleSubmit} className="user-form">
        <div className="form-group">
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter email"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            Update User
          </button>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="btn btn-secondary"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditUser;
