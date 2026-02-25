import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getUsers, deleteUser } from '../services/api';

const UserList = ({ showMessage }) => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [userToDelete, setUserToDelete] = useState(null);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const response = await getUsers();
            setUsers(response.data);
        } catch (error) {
            console.error('Failed to fetch users:', error);
            showMessage('Failed to load users from the server.', 'error');
        } finally {
            setLoading(false);
        }
    };

    const openDeleteModal = (user) => {
        setUserToDelete(user);
        setDeleteModalOpen(true);
    };

    const closeDeleteModal = () => {
        setUserToDelete(null);
        setDeleteModalOpen(false);
    };

    const confirmDelete = async () => {
        if (!userToDelete) return;
        try {
            await deleteUser(userToDelete.id);
            showMessage(`User ${userToDelete.name} deleted successfully!`, 'success');
            setUsers(users.filter(u => u.id !== userToDelete.id));
        } catch (error) {
            showMessage('Failed to delete user.', 'error');
        } finally {
            closeDeleteModal();
        }
    };

    if (loading) {
        return (
            <div className="loading-state">
                <p>Loading users...</p>
            </div>
        );
    }

    return (
        <>
            <div className="list-container card fade-in">
                <div className="list-header">
                    <h2>All Users</h2>
                    <span className="badge">{users.length} Users</span>
                </div>

                {users.length === 0 ? (
                    <div className="empty-state">
                        <p>No users found. Get started by adding a new user.</p>
                        <Link to="/add" className="btn btn-primary mt-3">Add First User</Link>
                    </div>
                ) : (
                    <div className="table-responsive">
                        <table className="user-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Age</th>
                                    <th className="actions-header">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((user) => (
                                    <tr key={user.id}>
                                        <td>{user.id}</td>
                                        <td><strong>{user.name}</strong></td>
                                        <td>{user.email}</td>
                                        <td>{user.age}</td>
                                        <td className="actions-cell">
                                            <Link to={`/edit/${user.id}`} className="btn btn-sm btn-outline-primary">
                                                Edit
                                            </Link>
                                            <button onClick={() => openDeleteModal(user)} className="btn btn-sm btn-outline-danger">
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Delete Confirmation Modal */}
            {deleteModalOpen && (
                <div className="modal-overlay">
                    <div className="modal-content scale-in">
                        <div className="modal-header">
                            <h3>Confirm Deletion</h3>
                            <button className="close-btn" onClick={closeDeleteModal}>&times;</button>
                        </div>
                        <div className="modal-body">
                            <p>Are you sure you want to delete <strong>{userToDelete?.name}</strong>?</p>
                        </div>
                        <div className="modal-footer">
                            <button className="btn btn-secondary" onClick={closeDeleteModal}>Cancel</button>
                            <button className="btn btn-danger" onClick={confirmDelete}>Delete</button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default UserList;
