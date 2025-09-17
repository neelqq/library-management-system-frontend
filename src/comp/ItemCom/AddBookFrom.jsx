import React, { useState } from 'react';
import './AddBookFrom.css';

const AddBookFrom = () => {
    const [book, setBook] = useState({
        title: '',
        author: '',
        category: '',
        description: '',
        numberOfStock: 0 // New field
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setBook(prevBook => ({
            ...prevBook,
            [name]: name === 'numberOfStock' ? parseInt(value, 10) || 0 : value // Convert to number for numberOfStock
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:8080/books', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(book)
            });
            if (response.ok) {
                const savedBook = await response.json();
                console.log('Book saved:', savedBook);
                // Reset form
                setBook({
                    title: '',
                    author: '',
                    category: '',
                    description: '',
                    numberOfStock: 0 // Reset new field
                });
                alert('Book added successfully!');
            } else {
                console.error('Failed to save book');
                alert('Failed to add book.');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Error saving book.');
        }
    };

    return (
        <div className="add-book-form-container">
            <h2>Add a New Book</h2>
            <form onSubmit={handleSubmit} className="add-book-form">
                <div className="form-group">
                    <label htmlFor="title">Title</label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        value={book.title}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="author">Author</label>
                    <input
                        type="text"
                        id="author"
                        name="author"
                        value={book.author}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="category">Category</label>
                    <input
                        type="text"
                        id="category"
                        name="category"
                        value={book.category}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="description">Description</label>
                    <textarea
                        id="description"
                        name="description"
                        value={book.description}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="numberOfStock">Number of Stock</label>
                    <input
                        type="number"
                        id="numberOfStock"
                        name="numberOfStock"
                        value={book.numberOfStock}
                        onChange={handleChange}
                        required
                        min="0"
                    />
                </div>
                <button type="submit" className="submit-btn">Add Book</button>
            </form>
        </div>
    );
};

export default AddBookFrom;
