import { useState } from "react"
import "./todo.css";

export default function TodoApp({text, onDelete, done, onToggle}){ 
    return(
        <>
        <div className="inputs mb-2 d-flex justify-content-space-between task">
            <span className="col text-start mt-1" style={{ textDecoration: done ? "line-through" : "none" }}>
        <input className="ms-2 me-2" type="checkbox" checked={done} onChange={onToggle}/>
        {text}</span>
        <button className="delete text-end" onClick={onDelete}>Delete</button>
        </div>
        </>
    )
}
