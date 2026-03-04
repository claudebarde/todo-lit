import { LitElement, css, html } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import "./Todos";
import "./TodosDone";
import type { Todo } from "./types/todo";

@customElement("todos-app")
export class TodosApp extends LitElement {
  @state()
  todos: Todo[] = [];
  @property({ type: String })
  newTodoText: string = "";

  static styles = css`
    :host {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      font-family: "Nunito", sans-serif;
      padding: 1rem;
    }

    .todos-container {
      display: flex;
      align-items: flex-start;
      gap: 2rem;
    }
  `;

  addTodo() {
    if (this.newTodoText.trim() === "") return;

    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text: this.newTodoText,
      done: false,
      createdAt: Date.now()
    };

    this.todos = [...this.todos, newTodo];
    this.newTodoText = "";
    // clears the input field after adding a todo
    const input = this.shadowRoot?.getElementById(
      "new-todo"
    ) as HTMLInputElement;
    if (input) {
      input.value = "";
    }
  }

  render() {
    return html`
      <h1>Todos List</h1>
      <div>
        <input
          type="text"
          id="new-todo"
          placeholder="Add a new todo"
          @input=${(e: Event) => {
            const input = e.target as HTMLInputElement;
            this.newTodoText = input.value;
          }}
        />
        <button @click=${this.addTodo}>Add</button>
      </div>
      <div class="todos-container">
        <todos-list
          .todos=${this.todos.filter(todo => !todo.done)}
          @todo-is-done=${(e: CustomEvent) => {
            const todoId = e.detail.todo;
            this.todos = this.todos.map(todo =>
              todo.id === todoId ? { ...todo, done: true } : todo
            );
          }}
        ></todos-list>
        <todos-done .todos=${this.todos.filter(todo => todo.done)}></todos-done>
      </div>
    `;
  }
}
