
import Address from "../value-object/address";
import DomainEvents from "../../@shared/event/domain-events";
import CustomerCreatedEvent from "../event/customer-created.event";
import CustomerAddressChangedEvent from "../event/customer-address-changed.event";

export default class Customer {
  private _address?: Address;
  private _active = false;
  private _rewardPoints = 0;

  constructor(private _id: string, private _name: string) {
    // Dispara evento de criação
    DomainEvents.dispatch(new CustomerCreatedEvent(this._id, this._name));
  }

  get id() { return this._id; }
  get name() { return this._name; }
  get Address() { return this._address!; }
  isActive() { return this._active; }
  get rewardPoints() { return this._rewardPoints; }

  changeAddress(address: Address) {
    this._address = address;
    const formatted = `${address.street}, ${address.number} - ${address.city}`;
    DomainEvents.dispatch(new CustomerAddressChangedEvent(this._id, this._name, formatted));
  }
}
