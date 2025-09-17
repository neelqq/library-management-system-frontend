        import React, { useState } from "react";

        const FromIssue = () => {
            const [userId, setUserId] = useState("");
            const [bookId, setBookId] = useState("");
            const [message, setMessage] = useState("");
            const handleIssueBook = async () => {
                if (!userId || !bookId) {
                    setMessage("Please enter both User ID and Book ID.");
                    return;
                }
                try {
                    const response = await fetch(`http://localhost:8080/ope/issue/${userId}/${bookId}`, {
                        method: "POST",
                    });
                    const text = await response.text();
                    setMessage(text);
                } catch (error) {
                    setMessage("Error issuing book.");
                }
            };
            return (
                <div style={{ maxWidth: 400, margin: "auto", padding: 20, border: "1px solid #ccc", borderRadius: 8 }}>
                    <h2>Issue Book</h2>
                    <div style={{ marginBottom: 10 }}>
                        <label>User ID:</label>
                        <input
                            type="text"
                            value={userId}
                            onChange={e => setUserId(e.target.value)}
                            style={{ width: "100%", padding: 8, marginTop: 4 }}
                        />
                    </div>
                    <div style={{ marginBottom: 10 }}>
                        <label>Book ID:</label>
                        <input
                            type="text"
                            value={bookId}
                            onChange={e => setBookId(e.target.value)}
                            style={{ width: "100%", padding: 8, marginTop: 4 }}
                        />
                    </div>
                    <button onClick={handleIssueBook} style={{ padding: "8px 16px", background: "#1976d2", color: "#fff", border: "none", borderRadius: 4 }}>
                        Issue Book
                    </button>
                    {message && (
                        <div style={{ marginTop: 16, color: message.startsWith("Book issued successfully") ? "green" : "red" }}>
                            {message}
                        </div>
                    )}
                </div>
            );
        };

        export default FromIssue;