import { useState, useEffect } from 'react';
import './IR.css';
import FromIssue from './FromIssue';

const Modal = ({ user, onClose, onBookReturn, returnLoading }) => {
    if (!user || !user.bookIssue || user.bookIssue.length === 0) return null;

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
        let intervalId;
        const fetchUsers = async () => {
            try {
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
        setLoading(true);
        fetchUsers();
        intervalId = setInterval(fetchUsers, 3000); // Poll every 3 seconds
        return () => clearInterval(intervalId);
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
        
        // Store original user data for comparison
        const originalUser = users.find(u => u.id.toString() === userId.toString());
        const originalBookCount = originalUser?.bookIssue?.length || 0;
        console.log('Original book count:', originalBookCount);
        
        // Attempt the return operation
        console.log('Making return request to backend...');
        
        try {
            const response = await fetch(`http://localhost:8080/ope/return/${userId}/${bookIssueId}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': '*/*'
                },
                mode: 'no-cors' // This bypasses CORS but we won't get response details
            });
            
            console.log('Request sent successfully (no-cors mode)');
            
        } catch (error) {
            console.log('Network error as expected:', error.message);
        }
        
        // Since backend deletes data but frontend gets network error,
        // we'll wait and check if the operation actually succeeded
        console.log('Waiting for backend to process the deletion...');
        await new Promise(resolve => setTimeout(resolve, 2000)); // Wait 2 seconds
        
        try {
            console.log('Checking if operation succeeded by fetching fresh data...');
            const usersResponse = await fetch('http://localhost:8080/user');
            
            if (usersResponse.ok) {
                const updatedUsers = await usersResponse.json();
                const updatedUser = updatedUsers.find(u => u.id.toString() === userId.toString());
                const newBookCount = updatedUser?.bookIssue?.length || 0;
                
                console.log('Updated book count:', newBookCount);
                console.log('Comparison:', { originalBookCount, newBookCount });
                
                if (newBookCount < originalBookCount) {
                    console.log('✅ SUCCESS: Book return operation completed! Book count decreased from', originalBookCount, 'to', newBookCount);
                    setUsers(updatedUsers);
                    setSelectedUser(updatedUser);
                    alert('Book returned successfully!');
                } else if (originalBookCount === 1 && !updatedUser) {
                    console.log('✅ SUCCESS: User no longer exists (returned last book)');
                    setUsers(updatedUsers);
                    setSelectedUser(null);
                    alert('Book returned successfully! User has no more issued books.');
                } else {
                    console.log('❌ No change detected - operation may have failed');
                    console.log('Retrying once more...');
                    
                    // Try one more time after additional wait
                    await new Promise(resolve => setTimeout(resolve, 2000));
                    const retryResponse = await fetch('http://localhost:8080/user');
                    
                    if (retryResponse.ok) {
                        const retryUsers = await retryResponse.json();
                        const retryUser = retryUsers.find(u => u.id.toString() === userId.toString());
                        const finalBookCount = retryUser?.bookIssue?.length || 0;
                        
                        if (finalBookCount < originalBookCount) {
                            console.log('✅ SUCCESS on retry: Book count decreased!');
                            setUsers(retryUsers);
                            setSelectedUser(retryUser);
                            alert('Book returned successfully!');
                        } else {
                            console.log('❌ Operation failed - no change after retry');
                            alert('Book return failed. Please try again or check the backend logs.');
                        }
                    } else {
                        alert('Could not verify operation. Please refresh the page to check status.');
                    }
                }
            } else {
                console.error('Failed to fetch updated user data for verification');
                alert('Could not verify if book was returned. Please refresh the page to check.');
            }
        } catch (verificationError) {
            console.error('Error during operation verification:', verificationError);
            alert('Could not verify if book was returned. Please refresh the page to check.');
        } finally {
            setReturnLoading(false);
            console.log('Return loading completed');
        }
    };

    if (loading) {
        return <div className="loading">Loading users...</div>;
    }

    if (error) {
        return <div className="error">Error: {error}</div>;
    }

    return (
        <div>
            <FromIssue/>
            <div className="ir-container">
                <h2>User List</h2>
                <div className="card-container">
                    {users.length > 0 ? (
                        users
                          .filter(user => user.bookIssue && user.bookIssue.length > 0)
                          .map(user => (
                            <div key={user.id} className="card">
                                <h4>{user.name}</h4>
                                <p><strong>User ID:</strong> {user.id}</p>
                                <p><strong>Books Issued:</strong> {user.bookIssue.length}</p>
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
        </div>
    );
};

export default IR;