import React, { useEffect, useState } from "react";
import API from "../api/api";

const ContactMessages = () => {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchMessages();
    }, []);

    const fetchMessages = async () => {
        setLoading(true);
        try {
            const res = await API.get("api/contact/list/");
            setMessages(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: "30px", background: "#f1f5f9", minHeight: "100vh" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" }}>
                <div>
                    <h1 style={{ fontSize: "32px", fontWeight: "800", color: "#0f172a", margin: 0 }}>
                        CONTACT MESSAGES
                    </h1>
                    <p style={{ color: "#64748b", marginTop: "5px" }}>Manage all user inquiries from the contact form</p>
                </div>
                <button 
                    onClick={fetchMessages}
                    style={{ 
                        padding: "12px 24px", 
                        background: "#18b95c", 
                        color: "white", 
                        border: "none", 
                        borderRadius: "8px", 
                        cursor: "pointer",
                        fontWeight: "700",
                        boxShadow: "0 4px 12px rgba(24, 185, 92, 0.2)"
                    }}
                >
                    {loading ? "REFRESHING..." : "REFRESH LIST"}
                </button>
            </div>

            <div style={{ background: "white", borderRadius: "12px", overflow: "hidden", boxShadow: "0 10px 25px rgba(0,0,0,0.05)" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                    <thead>
                        <tr style={{ background: "#1e293b", color: "white" }}>
                            <th style={{ padding: "18px" }}>DATE & TIME</th>
                            <th style={{ padding: "18px" }}>USER NAME</th>
                            <th style={{ padding: "18px" }}>CONTACT DETAILS</th>
                            <th style={{ padding: "18px" }}>SUBJECT</th>
                            <th style={{ padding: "18px" }}>MESSAGE</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan="5" style={{ padding: "100px", textAlign: "center", color: "#94a3b8", fontSize: "18px" }}>
                                    Loading messages...
                                </td>
                            </tr>
                        ) : messages.length === 0 ? (
                            <tr>
                                <td colSpan="5" style={{ padding: "100px", textAlign: "center", color: "#94a3b8" }}>
                                    <h3 style={{ color: "#334155", margin: 0 }}>No Messages Found</h3>
                                    <p style={{ marginTop: "10px" }}>New submissions will appear here in the table structure below.</p>
                                    <div style={{ marginTop: "20px", display: "inline-block", border: "1px dashed #cbd5e1", padding: "10px 20px", borderRadius: "8px" }}>
                                        <strong>Table structure is ready</strong>
                                    </div>
                                </td>
                            </tr>
                        ) : (
                            messages.map((m) => (
                                <tr key={m.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
                                    <td style={{ padding: "18px", color: "#64748b", whiteSpace: "nowrap" }}>{m.created_at}</td>
                                    <td style={{ padding: "18px", fontWeight: "700", color: "#1e293b" }}>{m.name}</td>
                                    <td style={{ padding: "18px" }}>
                                        <div style={{ fontWeight: "500" }}>{m.email}</div>
                                        <div style={{ color: "#94a3b8", fontSize: "12px" }}>{m.phone}</div>
                                    </td>
                                    <td style={{ padding: "18px" }}>
                                        <span style={{ 
                                            background: "#f1f5f9", 
                                            padding: "4px 12px", 
                                            borderRadius: "12px", 
                                            fontSize: "12px", 
                                            fontWeight: "700",
                                            color: "#475569"
                                        }}>
                                            {m.subject}
                                        </span>
                                    </td>
                                    <td style={{ padding: "18px", color: "#334155", lineHeight: "1.6" }}>{m.message}</td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ContactMessages;