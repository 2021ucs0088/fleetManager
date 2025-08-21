import { VehicleModel } from './../model/vehicle.model';
import { Component, OnInit } from '@angular/core';
import { VehicleRepository } from '../model/vehicles.repository';
import { Cart } from '../model/cart.model';
import { Router } from '@angular/router';

@Component({
  selector: 'home',
  templateUrl: 'home.component.html',
})
export class HomeComponent {
  constructor(
    private repository: VehicleRepository,
    private cart: Cart,
    private router: Router
  ) {}
  get Vehicles() {
    return this.repository.getAllVehicles();
  }

  bookedVechileOrNot() {
    return this.repository.bookedvehicles.length >= 1;
  }
  AddVehicleToCart(vehicle: VehicleModel) {
    this.repository.saveBooking(vehicle);
  }

  isBooked: boolean = false;
  isAnyVehicleBooked: boolean = false;
  checkBooked() {
    console.log(99);
    this.router.navigateByUrl('/bookingdetails');
    if (this.repository.bookedvehicles.length == 1) {
      this.isAnyVehicleBooked = true;
    }
  }
}
