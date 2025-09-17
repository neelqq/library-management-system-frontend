import React, { useState, useEffect } from 'react';
import './userData.css';
import AddUserForm from './addUserFrom';

const UserData = () => {
    const [users, setUsers] = useState([]);
    const [isFormVisible, setIsFormVisible] = useState(false);

    const fetchUsers = async () => {
        try {
            // This console log is helpful for seeing the fetch requests
            // console.log("Fetching user data...");
            const response = await fetch('http://localhost:8080/user');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            let data = await response.json();
            if (data && !Array.isArray(data)) {
                data = [data];
            }
            const processedUsers = data.map(user => ({
                id: user.id,
                name: user.name,
                bookIssueCount: user.bookIssue ? user.bookIssue.length : 0
            }));
            setUsers(processedUsers);
        } catch (error) {
            console.error("Could not fetch user data:", error);
        }
    };

    useEffect(() => {
        // Fetch data initially when the component loads
        fetchUsers();

        let intervalId = null;
        // Only set up the interval if the form is not visible
        if (!isFormVisible) {
            intervalId = setInterval(fetchUsers, 5000); // Fetches data every 5 seconds
        }

        // This is a cleanup function that React runs when the component unmounts
        // or when the dependencies in the array change.
        return () => {
            if (intervalId) {
                clearInterval(intervalId);
            }
        };
    }, [isFormVisible]); // The effect re-runs whenever isFormVisible changes

    const handleUserAdded = () => {
        setIsFormVisible(false);
        fetchUsers();
    };

    return (
        <>
            <div className="toolbar">
                <button onClick={() => setIsFormVisible(!isFormVisible)} className="add-user-btn">
                    {isFormVisible ? 'Hide Form' : '+ Add User'}
                </button>
            </div>

            {isFormVisible && (
                <AddUserForm onUserAdded={handleUserAdded} />
            )}

            <div className="user-list">
                {users.map((user) => (
                    <div key={user.id} className="user-card">
                        <h3>{user.name}</h3>
                        <p>ID: {user.id}</p>
                        <p>Books Issued: {user.bookIssueCount}</p>
                    </div>
                ))}
            </div>
        </>
    );
};

export default UserData;
