import { useState, useEffect } from 'react';
import './IR.css';

const Modal = ({ user, onClose, onBookReturn, returnLoading }) => {
    if (!user) return null;

    const handleReturnClick = (userId, issueId) => {
        console.log('Return button clicked!', { userId, issueId });
        if (typeof onBookReturn === 'function') {
            onBookReturn(userId, issueId);
        } else {
            console.error('onBookReturn is not a function');
            alert('Function not working properly');
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <button className="modal-close-button" onClick={onClose}>&times;</button>
                <div className="modal-header">
                    <h3>User Details: {user.name}</h3>
                </div>
                
                <div className="user-info">
                    <p><strong>User ID:</strong> {user.id}</p>
                    <p><strong>Name:</strong> {user.name}</p>
                    <p><strong>Total Issues:</strong> {user.issNum}</p>
                </div>

                <div className="books-section">
                    <h4>Issued Books ({user.bookIssue?.length || 0})</h4>
                    {user.bookIssue && user.bookIssue.length > 0 ? (
                        <div className="books-list">
                            {user.bookIssue.map((issue, index) => (
                                <div key={issue.isid || index} className="book-item">
                                    <div className="book-header">
                                        <h5>{issue.book?.title}</h5>
                                        <span className="issue-date">Issued: {issue.localDate}</span>
                                    </div>
                                    <p><strong>Author:</strong> {issue.book?.author}</p>
                                    <p><strong>Category:</strong> {issue.book?.category}</p>
                                    <p><strong>Description:</strong> {issue.book?.description}</p>
                                    <p><strong>Available Copies:</strong> {issue.book?.num}</p>
                                    <p><strong>Issue ID:</strong> {issue.isid}</p>
                                    
                                    {/* Test buttons */}
                                    <div style={{ marginTop: '10px' }}>
                                        <button 
                                            onClick={() => alert('Simple test button works!')}
                                            style={{ margin: '5px', padding: '8px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px' }}
                                        >
                                            Simple Test
                                        </button>
                                        
                                        <button 
                                            onClick={() => handleReturnClick(user.id, issue.isid)}
                                            style={{ margin: '5px', padding: '8px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px' }}
                                            disabled={returnLoading}
                                        >
                                            {returnLoading ? 'Returning...' : 'Simple Return'}
                                        </button>
                                        
                                        <button 
                                            className="return-btn"
                                            onClick={() => {
                                                console.log('Original return clicked');
                                                onBookReturn(user.id, issue.isid);
                                            }}
                                            disabled={returnLoading}
                                        >
                                            {returnLoading ? 'Returning...' : 'Original Return'}
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="no-books">No books currently issued</p>
                    )}
                </div>
            </div>
        </div>
    );
};

const IR = () => {
    const [users, setUsers] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [returnLoading, setReturnLoading] = useState(false);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                setLoading(true);
                const response = await fetch('http://localhost:8080/user');
                
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                
                const data = await response.json();
                setUsers(data);
                setError(null);
            } catch (error) {
                console.error('Error fetching users:', error);
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    const handleShowBooks = (userId) => {
        console.log('Show books clicked for user:', userId);
        const user = users.find(u => u.id === userId);
        
        if (user) {
            setSelectedUser(user);
            console.log('Selected user set:', user);
        } else {
            console.error('User not found with ID:', userId);
        }
    };

    const handleCloseModal = () => {
        setSelectedUser(null);
    };

    const handleBookReturn = async (userId, bookIssueId) => {
        console.log('=== BOOK RETURN FUNCTION CALLED ===');
        console.log('Parameters:', { userId, bookIssueId });
        console.log('Current returnLoading state:', returnLoading);
        
        if (!confirm('Are you sure you want to return this book?')) {
            console.log('User cancelled the operation');
            return;
        }

        setReturnLoading(true);
        console.log('Return loading set to true');
        
        try {
            console.log('Making fetch request...');
            const response = await fetch(`http://localhost:8080/ope/return/${userId}/${bookIssueId}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            console.log('Response received:', response.status, response.ok);
            
            if (response.ok) {
                const message = await response.text();
                console.log('Success message:', message);
                alert(message || 'Book returned successfully!');
                
                // Refresh users
                const usersResponse = await fetch('http://localhost:8080/user');
                if (usersResponse.ok) {
                    const updatedUsers = await usersResponse.json();
                    setUsers(updatedUsers);
                    
                    const updatedSelectedUser = updatedUsers.find(u => u.id.toString() === userId.toString());
                    setSelectedUser(updatedSelectedUser);
                    console.log('Data refreshed successfully');
                }
            } else {
                const errorMessage = await response.text();
                console.log('Error response:', errorMessage);
                alert(`Error: ${errorMessage}`);
            }
        } catch (error) {
            console.error('Catch block error:', error);
            
            // Try to refresh data anyway in case operation succeeded
            try {
                console.log('Trying to refresh data despite error...');
                await new Promise(resolve => setTimeout(resolve, 1000));
                
                const usersResponse = await fetch('http://localhost:8080/user');
                if (usersResponse.ok) {
                    const updatedUsers = await usersResponse.json();
                    const originalUser = users.find(u => u.id.toString() === userId.toString());
                    const updatedUser = updatedUsers.find(u => u.id.toString() === userId.toString());
                    
                    if (originalUser && updatedUser && updatedUser.bookIssue?.length < originalUser.bookIssue?.length) {
                        setUsers(updatedUsers);
                        setSelectedUser(updatedUser);
                        alert('Book returned successfully! (Despite network error)');
                        console.log('Operation was actually successful!');
                    } else {
                        alert('Network error: Could not connect to server. Please check if the server is running on localhost:8080');
                    }
                } else {
                    alert('Network error: Could not connect to server. Please check if the server is running on localhost:8080');
                }
            } catch (refreshError) {
                console.error('Refresh error:', refreshError);
                alert('Network error: Could not connect to server. Please check if the server is running on localhost:8080');
            }
        } finally {
            setReturnLoading(false);
            console.log('Return loading set to false');
        }
    };

    if (loading) {
        return <div className="loading">Loading users...</div>;
    }

    if (error) {
        return <div className="error">Error: {error}</div>;
    }

    return (
        <div className="ir-container">
            <h2>User List</h2>
            <div className="card-container">
                {users.length > 0 ? (
                    users.map(user => (
                        <div key={user.id} className="card">
                            <h4>{user.name}</h4>
                            <p><strong>User ID:</strong> {user.id}</p>
                            <p><strong>Issues:</strong> {user.issNum}</p>
                            <p><strong>Books Issued:</strong> {user.bookIssue?.length || 0}</p>
                            <button 
                                className="show-books-btn"
                                onClick={() => handleShowBooks(user.id)}
                            >
                                Show Books
                            </button>
                        </div>
                    ))
                ) : (
                    <p>No users found</p>
                )}
            </div>
            
            {selectedUser && (
                <Modal 
                    user={selectedUser} 
                    onClose={handleCloseModal} 
                    onBookReturn={handleBookReturn}
                    returnLoading={returnLoading}
                />
            )}
        </div>
    );
};

export default IR;
