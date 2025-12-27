
import DomainEvents from "../../@shared/event/domain-events";
import Customer from "../entity/customer";
import Address from "../value-object/address";
import EnviaConsoleLog1Handler from "../event/handler/envia-console-log-1.handler";
import EnviaConsoleLog2Handler from "../event/handler/envia-console-log-2.handler";
import EnviaConsoleLogHandler from "../event/handler/envia-console-log.handler";
import CustomerCreatedEvent from "../event/customer-created.event";
import CustomerAddressChangedEvent from "../event/customer-address-changed.event";

describe("Customer Domain Events", () => {
  const spy = jest.spyOn(console, "log").mockImplementation();

  afterEach(() => {
    DomainEvents.unregisterAll();
    spy.mockClear();
  });

  it("deve logar 2 vezes ao criar Customer", () => {
    DomainEvents.register(CustomerCreatedEvent.name, new EnviaConsoleLog1Handler());
    DomainEvents.register(CustomerCreatedEvent.name, new EnviaConsoleLog2Handler());

    new Customer("c1", "Customer 1");

    expect(spy).toHaveBeenCalledWith("Esse é o primeiro console.log do evento: CustomerCreated");
    expect(spy).toHaveBeenCalledWith("Esse é o segundo console.log do evento: CustomerCreated");
  });

  it("deve logar ao trocar o endereço", () => {
    DomainEvents.register(CustomerAddressChangedEvent.name, new EnviaConsoleLogHandler());

    const c = new Customer("c2", "Customer 2");
    c.changeAddress(new Address("Rua A", 10, "00000-000", "Luanda"));

    expect(spy).toHaveBeenCalledWith(
      "Endereço do cliente: c2, Customer 2 alterado para: Rua A, 10 - Luanda"
    );
  });
});
