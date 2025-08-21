import { Injectable } from '@angular/core';
import { RestDataSource } from './rest.dataSource';
import { VehicleModel } from './vehicle.model';
import { Router } from '@angular/router';
import { drivermodel } from './driver.model';

@Injectable()
export class VehicleRepository {
  vehicles: VehicleModel[] = [];
  bookedvehicles: VehicleModel[] = [];
  alldriver: drivermodel[] = [];

  constructor(private datasource: RestDataSource, private router: Router) {
    this.datasource.getVehicles().subscribe({
      next: (data: VehicleModel[]) => {
        this.vehicles = data;
      },
    });

    this.datasource.getBooked().subscribe({
      next: (data: VehicleModel[]) => {
        this.bookedvehicles = data;
      },
    });

    this.datasource.getDrivers().subscribe({
      next: (data: drivermodel[]) => {
        this.alldriver = data;
      },
    });
  }

  saveVehicle(vehicle: VehicleModel) {
    this.datasource.saveVehicle({ ...vehicle, id: Date.now() }).subscribe({
      next: (savedVehicle: VehicleModel) => {
        this.vehicles.push(savedVehicle);
      },
    });
  }

  getAllVehicles(): VehicleModel[] {
    return this.vehicles;
  }

  saveBooking(vehicle: any) {
    this.datasource.saveBooking({ ...vehicle, id: Date.now() }).subscribe({
      next: (bookedVehicle: VehicleModel) => {
        this.bookedvehicles.push(bookedVehicle);
      },
    });
  }

  getBookedVehcile(): VehicleModel[] {
    return this.bookedvehicles;
  }

  saveDriverDetails(driver: drivermodel) {
    this.datasource.saveDriverDetails(driver).subscribe({
      next: (response: drivermodel) => {
        this.alldriver.push(response);
      },
    });
  }

  checkExistingDriver(email: string, password: string): boolean {
    console.log(this.alldriver);
    for (let element of this.alldriver) {
      if (element.email === email && element.password === password) {
        return true;
      }
    }
    return false;
  }

  removeVehicle(id: any) {
    this.datasource.removeVehicle(id).subscribe({
      next: (id: any) => {
        this.bookedvehicles.splice(0, 1);
      },
    });
  }
}
