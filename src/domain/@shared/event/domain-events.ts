
import EventDispatcher from "./event-dispatcher";
import EventInterface from "./event-interface";
import EventHandlerInterface from "./event-handler.interface";

/** Facade estática para gerenciamento de eventos no domínio */
export default class DomainEvents {
  private static dispatcher: EventDispatcher = new EventDispatcher();

  static register(eventName: string, handler: EventHandlerInterface): void {
    this.dispatcher.register(eventName, handler);
  }

  static unregister(eventName: string, handler: EventHandlerInterface): void {
    this.dispatcher.unregister(eventName, handler);
  }

  static unregisterAll(): void {
    this.dispatcher.unregisterAll();
  }

  static dispatch(event: EventInterface): void {
    this.dispatcher.notify(event);
  }
}
