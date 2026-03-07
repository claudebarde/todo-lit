import { LitElement, css, html, svg } from "lit";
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
      align-items: stretch;
      gap: 2rem;
    }

    input[type="text"] {
      padding: 0.5rem;
      border-radius: 4px;
      border: 1px solid #ccc;
    }

    button {
      padding: 0.5rem 1rem;
      border-radius: 4px;
      border: 1px solid #ccc;
      cursor: pointer;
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
    const flameIcon = svg`
      <svg
        viewBox="0 0 160 200"
        width="32"
        height="32"
        aria-hidden="true"
        focusable="false"
      >
        <path
          fill="#324fff"
          d="M80 0L40 40v80l40-40V0zm0 80v80l40-40V40L80 80zm40 40v80l40-40V80l-40 40zm-80 0L0 80v80l40 40v-80z"
        />
      </svg>
    `;

    return html`
      <h1>Todos List ${flameIcon}</h1>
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
      <button @click=${() => (this.todos = [])}>Clear All</button>
    `;
  }
}
