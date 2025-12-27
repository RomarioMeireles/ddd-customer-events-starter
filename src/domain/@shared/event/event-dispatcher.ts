
import EventInterface from "./event-interface";
import EventHandlerInterface from "./event-handler.interface";

export default class EventDispatcher {
  private handlers: { [eventName: string]: EventHandlerInterface[] } = {};

  register(eventName: string, handler: EventHandlerInterface): void {
    if (!this.handlers[eventName]) this.handlers[eventName] = [];
    this.handlers[eventName].push(handler);
  }

  unregister(eventName: string, handler: EventHandlerInterface): void {
    const list = this.handlers[eventName];
    if (!list) return;
    this.handlers[eventName] = list.filter((h) => h !== handler);
  }

  unregisterAll(): void {
    this.handlers = {};
  }

  notify(event: EventInterface): void {
    const eventName = event.constructor.name;
    const list = this.handlers[eventName] || [];
    for (const handler of list) handler.handle(event);
  }
}
