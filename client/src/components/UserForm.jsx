import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { getUserById, createUser, updateUser } from '../services/api';

const UserForm = ({ showMessage }) => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditMode = Boolean(id);

    const [formData, setFormData] = useState({ name: '', email: '', age: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(isEditMode);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (isEditMode) {
            fetchUser();
        }
    }, [id]);

    const fetchUser = async () => {
        try {
            const response = await getUserById(id);
            setFormData({
                name: response.data.name,
                email: response.data.email,
                age: response.data.age.toString()
            });
            setLoading(false);
        } catch (err) {
            console.error('Error fetching user', err);
            showMessage('Could not fetch user details for editing', 'error');
            navigate('/');
        }
    };

    const validate = () => {
        if (!formData.name || formData.name.trim().length < 3) {
            return 'Name must be at least 3 characters long.';
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.email || !emailRegex.test(formData.email)) {
            return 'Please enter a valid email address.';
        }
        const age = parseInt(formData.age, 10);
        if (!formData.age || isNaN(age) || age < 1 || age > 120) {
            return 'Age must be a number between 1 and 120.';
        }
        return '';
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validationError = validate();
        if (validationError) {
            setError(validationError);
            return;
        }

        setSaving(true);
        const apiPayload = {
            ...formData,
            age: parseInt(formData.age, 10)
        };

        try {
            if (isEditMode) {
                await updateUser(id, apiPayload);
                showMessage('User updated successfully!', 'success');
            } else {
                await createUser(apiPayload);
                showMessage('User added successfully!', 'success');
            }
            navigate('/');
        } catch (err) {
            const errorMsg = err.response?.data?.error || 'An error occurred while saving the user.';
            setError(errorMsg);
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="loading-state">
                <p>Loading user details...</p>
            </div>
        );
    }

    return (
        <div className="form-container card fade-in">
            <div className="form-header">
                <Link to="/" className="back-link" title="Back to List">←</Link>
                <h2>{isEditMode ? 'Edit User' : 'Create New User'}</h2>
            </div>

            {error && <div className="error-message"> {error}</div>}

            <form onSubmit={handleSubmit} className="user-form">
                <div className="form-group">
                    <label htmlFor="name">Full Name</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. John Doe"
                        className="form-control"
                    />
                    <small className="help-text">Must be at least 3 characters</small>
                </div>

                <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="e.g. john@example.com"
                        className="form-control"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="age">Age</label>
                    <input
                        type="number"
                        id="age"
                        name="age"
                        value={formData.age}
                        onChange={handleChange}
                        placeholder="e.g. 25"
                        className="form-control"
                    />
                    <small className="help-text">Valid range: 1 - 120</small>
                </div>

                <div className="form-actions">
                    <button type="submit" className="btn btn-primary" disabled={saving}>
                        {saving ? 'Saving...' : (isEditMode ? 'Save Changes' : 'Create User')}
                    </button>
                    <Link to="/" className="btn btn-secondary">
                        Cancel
                    </Link>
                </div>
            </form>
        </div>
    );
};

export default UserForm;
