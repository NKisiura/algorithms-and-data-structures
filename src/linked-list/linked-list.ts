import { Node } from "./node";

export class LinkedList<T> {
  private head: Node<T> | null = null;

  public append(value: T): void {
    const newNode = new Node(value);

    if (!this.head) {
      this.head = newNode;
      return;
    }

    let current = this.head;
    while (current.next) {
      current = current.next;
    }
    current.next = newNode;
  }

  public prepend(value: T): void {
    this.head = new Node(value, this.head);
  }

  public delete(value: T): void {
    if (!this.head) {
      return;
    }

    if (this.head.value === value) {
      this.head = this.head.next;
      return;
    }

    let current = this.head;
    while (current.next) {
      if (current.next.value === value) {
        current.next = current.next.next;
        return;
      }
      current = current.next;
    }
  }

  public find(cb: (value: T) => boolean): T | null {
    if (!this.head) {
      return null;
    }

    let current: Node<T> | null = this.head;
    while (current) {
      if (cb(current.value)) {
        return current.value;
      }
      current = current.next;
    }
    return null;
  }
}
