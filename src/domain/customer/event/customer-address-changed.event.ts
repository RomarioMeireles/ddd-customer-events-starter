
import EventInterface from "../../@shared/event/event-interface";

export default class CustomerAddressChangedEvent implements EventInterface {
  dateTimeOccurred: Date;
  eventData: { id: string; name: string; address: string };

  constructor(id: string, name: string, address: string) {
    this.dateTimeOccurred = new Date();
    this.eventData = { id, name, address };
  }
}
