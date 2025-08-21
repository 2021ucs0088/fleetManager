import { SharedData } from './shared';
import { VehicleRepository } from './../model/vehicles.repository';
import { Component } from '@angular/core';

@Component({
  selector: 'booking-form',
  templateUrl: 'bookingForm.component.html',
})
export class BookingFormComponent {
  public source = '';
  public destination = '';
  public driverName = '';
  public driverNumber = '';

  constructor(
    private repository: VehicleRepository,
    private shared: SharedData
  ) {}

  requestToFleetManager() {
    this.shared.dataToBeSharedToFleetManager([
      {
        source: this.source,
        destination: this.destination,
        driverName: this.driverName,
        driverNumber: this.driverNumber,
      },
      this.repository.bookedvehicles[0],
    ]);
  }
}
