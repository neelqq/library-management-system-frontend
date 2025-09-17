import React, { useState } from 'react';
import './addUserFrom.css';

const AddUserForm = ({ onUserAdded, onClose }) => {
    const [id, setId] = useState('');
    const [name, setName] = useState('');
    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setMessage('');
        setIsError(false);

        if (!id || !name) {
            setMessage('Both fields are required.');
            setIsError(true);
            return;
        }

        const userData = {
            id: id,
            name: name,
        };

        try {
            const response = await fetch('http://localhost:8080/user', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(userData),
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({ message: 'An unknown server error occurred.' }));
                throw new Error(errorData.message || 'Network response was not ok');
            }

            // Call the callback to refresh the user list and close the form
            onUserAdded();

        } catch (error) {
            console.error('Submission Error:', error);
            setMessage(error.message || 'Failed to add user. Please check the console.');
            setIsError(true);
        }
    };

    return (
        <div className="form-container">
            <form onSubmit={handleSubmit} className="add-user-form" noValidate>
                <h2>Add New User</h2>
                <div className="form-group">
                    <label htmlFor="reg-id">Registration Number</label>
                    <input
                        type="text"
                        id="reg-id"
                        value={id}
                        onChange={(e) => setId(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input
                        type="text"
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>
                <div className="form-actions">
                    <button type="button" onClick={onClose} className="cancel-btn">Cancel</button>
                    <button type="submit" className="submit-btn">Submit</button>
                </div>
                {message && (
                    <p className={`form-message ${isError ? 'error' : 'success'}`}>
                        {message}
                    </p>
                )}
            </form>
        </div>
    );
};

export default AddUserForm;