import React, { useState } from "react";
import "./Dashboard.css";

function Dashboard() {
    const [students, setStudents] = useState([]);

    const addStudent = () => {
        const newStudent = {
            id: Date.now(),
            name: "Student " + Math.floor(Math.random() * 100),
            attendance: "Present",
            seat: "A" + Math.floor(Math.random() * 10),
            engagement: Math.floor(Math.random() * 100)
        };

        setStudents([...students, newStudent]);
    };

    const deleteStudent = (id) => {
        setStudents(students.filter(s => s.id !== id));
    };

    return (
        <div className="container">
            <h1 className="title">📊 Smart Classroom Dashboard</h1>

            <button className="add-btn" onClick={addStudent}>
                ➕ Scan RFID
            </button>

            <table className="table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Attendance</th>
                        <th>Seat</th>
                        <th>Engagement</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {students.map((s) => (
                        <tr key={s.id}>
                            <td>{s.name}</td>
                            <td className="present">{s.attendance}</td>
                            <td>{s.seat}</td>
                            <td>{s.engagement}%</td>
                            <td>
                                <button className="delete-btn" onClick={() => deleteStudent(s.id)}>
                                    ❌ Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Dashboard;