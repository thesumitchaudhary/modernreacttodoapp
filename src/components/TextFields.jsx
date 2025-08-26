import React, { useState } from "react";
import { Textarea } from "../components/ui/textarea";
import { MoreHorizontal, CheckCircle, Trash2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

let globalId = 0;

export const TextFields = ({
  todos,
  setTodos,
  input,
  setInput,
  search,
  setSearch,
}) => {
  const [filter, setFilter] = useState("all"); // 🔥 track selected tab

  // Add new todo
  const addTodos = () => {
    if (input.trim() === "") return;

    const newTodo = { todos: input, id: globalId++, completed: false };
    setTodos((oldTodos) => [...oldTodos, newTodo]);
    setInput("");
  };

  const tryToCheckForEnterKey = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addTodos();
    }
  };

  // Delete todo
  const deleteTodos = (id) => {
    setTodos((oldTodos) => oldTodos.filter((todo) => todo.id !== id));
    globalId -= 1;
  };

  // Toggle completed
  const completeTodo = (id) => {
    setTodos((oldTodos) =>
      oldTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // ✅ Apply both search + filter
  const filteredTodos = todos
    .filter((item) =>
      item.todos.toLowerCase().includes(search.toLowerCase())
    )
    .filter((item) => {
      if (filter === "active") return !item.completed;
      if (filter === "completed") return item.completed;
      return true; // all
    });

  return (
    <div className="grid place-items-center w-[375px] xl:w-[1280px] xl:mx-auto mt-19 text-white">
      {/* Search Bar */}
      <div>
        <Textarea
          showIcon
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-[350px] h-[10px]"
          placeholder="Search todos..."
        />
      </div>

      {/* Header with Filter Tabs */}
      <div className="flex justify-between w-[350px] mt-5">
        <h3 className="p-2">{todos.length} Todos</h3>
        <div className="flex gap-3 border p-2 rounded">
          <button
            onClick={() => setFilter("all")}
            className={`${filter === "all" ? "text-blue-400 font-bold" : ""}`}
          >
            All
          </button>
          <button
            onClick={() => setFilter("active")}
            className={`${filter === "active" ? "text-blue-400 font-bold" : ""}`}
          >
            Active
          </button>
          <button
            onClick={() => setFilter("completed")}
            className={`${filter === "completed" ? "text-blue-400 font-bold" : ""}`}
          >
            Completed
          </button>
        </div>
      </div>

      {/* Todo List */}
      <div className="flex justify-center items-center mt-5">
        <ul className="w-[350px]">
          {filteredTodos.length === 0 ? (
            <p className="text-center text-gray-400">No Todos Found</p>
          ) : (
            filteredTodos.map((item) => (
              <li
                key={item.id}
                className={`p-2 mt-3 flex justify-between items-center rounded-2xl border w-full ${
                  item.completed ? "line-through text-gray-400" : ""
                }`}
              >
                {item.todos}

                {/* Three Dots Dropdown */}
                <DropdownMenu>
                  <DropdownMenuTrigger>
                    <MoreHorizontal className="cursor-pointer" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem onClick={() => completeTodo(item.id)}>
                      <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                      {item.completed ? "Mark as Active" : "Mark as Completed"}
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => deleteTodos(item.id)}
                      className="text-red-500"
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </li>
            ))
          )}
        </ul>
      </div>

      {/* Input for new todos */}
      <div className="grid place-items-center mt-5 w-[350px]">
        <Textarea
          showButton
          onButtonClick={addTodos}
          onKeyDown={tryToCheckForEnterKey}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="border w-full"
          placeholder="Enter your todo"
        />
      </div>
    </div>
  );
};
