import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import type { Todo } from "./types/todo";
import { todoColumn } from "./styles";

@customElement("todos-list")
export class TodosList extends LitElement {
  @property({ attribute: false })
  todos: Todo[] = [];

  static styles = [
    todoColumn,
    css`
      :host {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: flex-start;
        padding: 1rem;
        width: 200px;
        text-align: center;
      }
    `
  ];

  markAsDone(id: string) {
    const event = new CustomEvent("todo-is-done", {
      detail: {
        todo: id
      }
    });
    this.dispatchEvent(event);
  }

  render() {
    return html`
      <h4>Todos ${this.todos.length > 0 ? `(${this.todos.length})` : ""}</h4>
      <div>
        ${this.todos.map(
          todo =>
            html`<div>
              ${todo.text}
              <button
                @click=${() => this.markAsDone(todo.id)}
              />
                done
            </button>
            </div>`
        )}
      </div>
    `;
  }
}
