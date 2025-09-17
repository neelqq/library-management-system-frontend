import { useState, useEffect } from 'react';
import './BooksData.css';
import React from 'react';
import AddBookFrom from './AddBookFrom';

const BooksData = () => {
    console.log('BooksData component rendering...');
    const [books, setBooks] = useState([]);
    const [showAddBookForm, setShowAddBookForm] = useState(false); // Reintroduce state
    const [error, setError] = useState(null);

    const fetchBooks = async () => {
        try {
            const response = await fetch('http://localhost:8080/books');
            if (response.status === 404) {
                // No books found, but not an error in fetching
                setBooks([]);
                setError(null); // Clear any previous errors
                return;
            }
            if (!response.ok) {
                throw new Error('Data fetching failed');
            }
            const data = await response.json();
            setBooks(data);
            setError(null); // Clear any previous errors on successful fetch
        } catch (error) {
            setError(error.message);
        }
    };

    const handleDelete = async (bookId) => {
        try {
            const response = await fetch(`http://localhost:8080/books/${bookId}`, {
                method: 'DELETE',
            });

            if (response.ok) {
                setBooks(prevBooks => prevBooks.filter(book => book.id !== bookId));
                alert('Book deleted successfully!');
            } else if (response.status === 404) {
                alert('Book not found.');
            } else {
                alert('Failed to delete book.');
            }
        } catch (error) {
            console.error('Error deleting book:', error);
            alert('Error deleting book.');
        }
    };

    useEffect(() => {
        fetchBooks();
        const intervalId = setInterval(fetchBooks, 5000);
        return () => clearInterval(intervalId);
    }, []);

  
    const colors = [
        '#1abc9c', '#3498db', '#9b59b6', '#e74c3c', '#f1c40f',
        '#2ecc71', '#34495e', '#e67e22', '#95a5a6', '#16a085'
    ];

    if (error) {
        return <div className="error-message">Error: {error}</div>;
    }

    return (
        <>
            <div className="books-data-header">
                <button onClick={() => setShowAddBookForm(!showAddBookForm)} className="add-book-toggle-btn">
                    {showAddBookForm ? 'Hide Add Book Form' : 'Add New Book'}
                </button>
            </div>
            {showAddBookForm && <AddBookFrom />}
            <div className="books-container">
                {books.length === 0 ? (
                    <p className="no-books-message">No books found.</p>
                ) : (
                    books.map((book, index) => (
                        <div
                            className="book-card"
                            key={book.id}
                            style={{ backgroundColor: colors[index % colors.length] }}
                        >
                            <h2 className="book-title">{book.title}</h2>
                            <p className="book-author">by {book.author}</p>
                            <p className="book-category">_ {book.category}</p>
                            <p className="book-description">{book.description}</p>
                            <button onClick={() => handleDelete(book.id)} className="delete-book-btn">Delete</button>
                        </div>
                    ))
                )}
            </div>
        </>
    );
};

export default BooksData;
