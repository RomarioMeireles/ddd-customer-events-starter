
import EventInterface from "../../@shared/event/event-interface";

export default class CustomerCreatedEvent implements EventInterface {
  dateTimeOccurred: Date;
  eventData: { id: string; name: string };

  constructor(id: string, name: string) {
    this.dateTimeOccurred = new Date();
    this.eventData = { id, name };
  }
}
