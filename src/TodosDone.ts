import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import type { Todo } from "./types/todo";
import { todoColumn } from "./styles";

@customElement("todos-done")
export class TodosDone extends LitElement {
  @property({ type: Array })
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

  render() {
    return html`
      <h4>Todos - Done</h4>
      <div>${this.todos.map(todo => html`<div>${todo.text}</div>`)}</div>
    `;
  }
}
