'use client';

import React, { useMemo, useState } from "react";

type Todo = {
 id: string;
 text: string;
 done: boolean;
};

export default function HomePage() {
 const [text, setText] = useState("");
 const [todos, setTodos] = useState<Todo[]>([
 { id: "1", text: "Design UI", done: false },
 { id: "2", text: "Build API", done: false },
 { id: "3", text: "Write tests", done: false },
 ]);
 const [isAuthed, setIsAuthed] = useState(false);
 const [isLoading, setIsLoading] = useState(false);
 const [login, setLogin] = useState({ username: "", password: "" });
 const [hideCompleted, setHideCompleted] = useState(false);
 const [newTodoId, setNewTodoId] = useState<string | null>(null);

 const canLogin = useMemo(
 () => login.username.trim() && login.password.trim(),
 [login]
 );

 const canAdd = useMemo(() => text.trim().length >0, [text]);

 const openCount = useMemo(() => todos.filter((t) => !t.done).length, [todos]);
 const doneCount = useMemo(() => todos.filter((t) => t.done).length, [todos]);

 function addTodo() {
 const trimmed = text.trim();
 if (!trimmed) return;
 const id = crypto.randomUUID();
 setTodos((prev) => [
 { id, text: trimmed, done: false },
 ...prev,
 ]);
 setNewTodoId(id);
 setTimeout(() => setNewTodoId((prev) => (prev === id ? null : prev)), 350);
 setText("");
 }

 function toggleTodo(id: string) {
 setTodos((prev) =>
 prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
 );
 }

 function removeTodo(id: string) {
 setTodos((prev) => prev.filter((t) => t.id !== id));
 }

 function moveTodo(id: string, direction: "up" | "down") {
 setTodos((prev) => {
 const index = prev.findIndex((t) => t.id === id);
 if (index === -1) return prev;
 const targetIndex = direction === "up" ? index -1 : index +1;
 if (targetIndex <0 || targetIndex >= prev.length) return prev;
 const next = [...prev];
 const [item] = next.splice(index,1);
 next.splice(targetIndex,0, item);
 return next;
 });
 }

 function handleLoginSubmit(e: React.FormEvent) {
 e.preventDefault();
 if (!canLogin) return;
 setIsLoading(true);
 setTimeout(() => {
 setIsLoading(false);
 setIsAuthed(true);
 }, 800);
 }

 const visibleTodos = useMemo(
 () => (hideCompleted ? todos.filter((t) => !t.done) : todos),
 [hideCompleted, todos]
 );

 return (
 <main style={{
 minHeight: "100vh",
 display: "grid",
 placeItems: "center",
 background: "#f7f7fb",
 padding: "2rem",
 }}
 >
 <style>{`
 @keyframes fadeInUp {
 from { opacity: 0; transform: translateY(6px); }
 to { opacity: 1; transform: translateY(0); }
 }
 @keyframes spin {
 to { transform: rotate(360deg); }
 }
 `}</style>

 {!isAuthed && !isLoading && (
 <section style={{
 width: "100%",
 maxWidth: 420,
 background: "#ffffff",
 borderRadius: 16,
 padding: "2rem",
 boxShadow: "010px30px rgba(0,0,0,0.08)",
 }}
 >
 <header style={{ marginBottom: "1.5rem" }}>
 <h1 style={{ margin:0, fontSize: "1.5rem", color: "#111827" }}>
 Login
 </h1>
 <p style={{ marginTop: "0.5rem", color: "#6b7280" }}>
 Use any username/password.
 </p>
 </header>

 <form onSubmit={handleLoginSubmit} style={{ display: "grid", gap: "0.75rem" }}>
 <input
 type="text"
 placeholder="Username"
 value={login.username}
 onChange={(e) => setLogin((p) => ({ ...p, username: e.target.value }))}
 style={{
 padding: "0.75rem1rem",
 borderRadius:12,
 border: "1px solid #e5e7eb",
 outline: "none",
 }}
 />
 <input
 type="password"
 placeholder="Password"
 value={login.password}
 onChange={(e) => setLogin((p) => ({ ...p, password: e.target.value }))}
 style={{
 padding: "0.75rem1rem",
 borderRadius:12,
 border: "1px solid #e5e7eb",
 outline: "none",
 }}
 />
 <button
 type="submit"
 disabled={!canLogin}
 style={{
 padding: "0.75rem1rem",
 borderRadius:12,
 border: "none",
 background: canLogin ? "#111827" : "#9ca3af",
 color: "#ffffff",
 cursor: canLogin ? "pointer" : "not-allowed",
 }}
 >
 Login
 </button>
 </form>
 </section>
 )}

 {isLoading && (
 <section style={{
 width: "100%",
 maxWidth: 420,
 background: "#ffffff",
 borderRadius: 16,
 padding: "2rem",
 boxShadow: "010px30px rgba(0,0,0,0.08)",
 display: "grid",
 placeItems: "center",
 gap: "0.75rem",
 }}
 >
 <div style={{
 width: 36,
 height: 36,
 borderRadius: "50%",
 border: "4px solid #e5e7eb",
 borderTopColor: "#111827",
 animation: "spin 0.8s linear infinite",
 }} />
 <p style={{ margin: 0, color: "#6b7280" }}>Loading...</p>
 </section>
 )}

 {isAuthed && !isLoading && (
 <section style={{
 width: "100%",
 maxWidth:640,
 background: "#ffffff",
 borderRadius:16,
 padding: "2rem",
 boxShadow: "010px30px rgba(0,0,0,0.08)",
 }}
 >
 <header style={{ marginBottom: "1.5rem" }}>
 <h1 style={{ margin:0, fontSize: "1.75rem", color: "#111827" }}>
 Todo App </h1>
 <p style={{ marginTop: "0.5rem", color: "#6b7280" }}>
 Plan and track your tasks.
 </p>
 </header>

 <form onSubmit={(e) => {
 e.preventDefault();
 addTodo();
 }}
 style={{
 display: "flex",
 gap: "0.75rem",
 marginBottom: "1.5rem",
 }}
 >
 <input type="text"
 placeholder="Add a new task..."
 value={text}
 onChange={(e) => setText(e.target.value)}
 style={{
 flex:1,
 padding: "0.75rem1rem",
 borderRadius:12,
 border: "1px solid #e5e7eb",
 outline: "none",
 }}
 />
 <button type="submit"
 disabled={!canAdd}
 style={{
 padding: "0.75rem1rem",
 borderRadius:12,
 border: "none",
 background: canAdd ? "#111827" : "#9ca3af",
 color: "#ffffff",
 cursor: canAdd ? "pointer" : "not-allowed",
 }}
 >
 Add </button>
 </form>

 <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.75rem", alignItems: "center" }}>
 <button
 type="button"
 onClick={() => setHideCompleted((v) => !v)}
 style={{
 border: "none",
 background: "#f3f4f6",
 color: "#111827",
 padding: "0.4rem0.75rem",
 borderRadius:8,
 cursor: "pointer",
 }}
 >
 {hideCompleted ? "Show completed" : "Hide completed"}
 </button>

 <div style={{ fontSize: "0.9rem", color: "#6b7280" }}>
 Open: {openCount} • Done: {doneCount}
 </div>
 </div>

 <div style={{ minHeight: 280, maxHeight: 280, overflowY: "auto" }}>
 <ul style={{ listStyle: "none", padding:0, margin:0 }}>
 {visibleTodos.map((item, index) => (
 <li key={item.id}
 style={{
 display: "grid",
 gridTemplateColumns: "1fr auto",
 gap: "0.75rem",
 alignItems: "center",
 padding: "0.75rem1rem",
 border: "1px solid #e5e7eb",
 borderRadius:12,
 marginBottom: "0.75rem",
 animation: item.id === newTodoId ? "fadeInUp 0.25s ease-out" : "none",
 }}
 >
 <label style={{
 display: "flex",
 gap: "0.75rem",
 alignItems: "center",
 color: item.done ? "#9ca3af" : "#111827",
 textDecoration: item.done ? "line-through" : "none",
 }}
 >
 <input type="checkbox"
 checked={item.done}
 onChange={() => toggleTodo(item.id)}
 />
 {item.text}
 </label>

 <div style={{ display: "flex", gap: "0.5rem" }}>
 <button type="button"
 onClick={() => moveTodo(item.id, "up")}
 disabled={index ===0}
 style={{
 border: "none",
 background: "#f3f4f6",
 color: "#111827",
 padding: "0.4rem0.6rem",
 borderRadius:8,
 cursor: index ===0 ? "not-allowed" : "pointer",
 }}
 >
 Up </button>
 <button type="button"
 onClick={() => moveTodo(item.id, "down")}
 disabled={index === todos.length -1}
 style={{
 border: "none",
 background: "#f3f4f6",
 color: "#111827",
 padding: "0.4rem0.6rem",
 borderRadius:8,
 cursor:
 index === todos.length -1 ? "not-allowed" : "pointer",
 }}
 >
 Down </button>
 <button type="button"
 onClick={() => removeTodo(item.id)}
 style={{
 border: "none",
 background: "#fee2e2",
 color: "#991b1b",
 padding: "0.4rem0.6rem",
 borderRadius:8,
 cursor: "pointer",
 }}
 >
 Remove </button>
 </div>
 </li>
 ))}
 </ul>
 </div>
 </section>
 )}
 </main>
 );
}