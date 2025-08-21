import { Injectable } from '@angular/core';
import { VehicleModel } from './vehicle.model';

@Injectable()
export class Cart {
  lines: VehicleModel[] = [];

  addLine(vehicle: VehicleModel): void {
    const exists = this.lines.find(
      (line) => line.vehicleNo === vehicle.vehicleNo
    );

    if (!exists) {
      this.lines.push(vehicle);
    }
  }

  getItems(): any {
    return 'hllo';
  }
}
