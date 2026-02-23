import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import type { Todo } from '@/types/todo';

const DATA_FILE = path.join(process.cwd(), 'data', 'todos.json');

async function ensureDataFile() {
    const dir = path.dirname(DATA_FILE);
    await fs.mkdir(dir, { recursive: true });

    try {
        await fs.access(DATA_FILE);
    } catch {
        await fs.writeFile(DATA_FILE, JSON.stringify([]));
    }
}

async function readTodos(): Promise<Todo[]> {
    await ensureDataFile();
    const data = await fs.readFile(DATA_FILE, 'utf-8');
    return JSON.parse(data);
}

async function writeTodos(todos: Todo[]) {
    await fs.writeFile(DATA_FILE, JSON.stringify(todos, null, 2));
}

export async function GET() {
    const todos = await readTodos();
    return NextResponse.json(todos);
}

export async function POST(request: NextRequest) {
    const { text } = await request.json();
    const todos = await readTodos();

    const newTodo: Todo = {
        id: Date.now().toString(),
        text,
        done: false,
        createdAt: new Date().toISOString(),
    };

    todos.push(newTodo);
    await writeTodos(todos);

    return NextResponse.json(newTodo, { status: 201 });
}

export async function PATCH(request: NextRequest) {
    const { id, done } = await request.json();
    const todos = await readTodos();

    const todo = todos.find(t => t.id === id);
    if (todo) {
        todo.done = done;
        await writeTodos(todos);
        return NextResponse.json(todo);
    }

    return NextResponse.json({ error: 'Todo not found' }, { status: 404 });
}

export async function DELETE(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    const todos = await readTodos();
    const filtered = todos.filter(t => t.id !== id);
    await writeTodos(filtered);

    return NextResponse.json({ success: true });
}
