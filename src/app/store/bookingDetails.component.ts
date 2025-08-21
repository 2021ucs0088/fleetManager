import { Component } from '@angular/core';
import { RestDataSource } from '../model/rest.dataSource';
import { VehicleRepository } from '../model/vehicles.repository';
import { VehicleModel } from '../model/vehicle.model';

@Component({
  selector: 'booking-details',
  templateUrl: 'bookingDetails.component.html',
})
export class BookingDetailsComponent {
  constructor(public repository: VehicleRepository) {}
  removeVehicle(id: any) {
    this.repository.removeVehicle(id);
  }
}
