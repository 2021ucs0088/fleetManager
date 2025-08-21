import { Component } from '@angular/core';
import { VehicleRepository } from '../model/vehicles.repository';
import { drivermodel } from '../model/driver.model';

@Component({
  selector: 'selector-name',
  templateUrl: 'signup.component.html',
})
export class SignUpComponent {
  driver = new drivermodel();

  name = '';
  password = '';
  email = '';
  phone = '';

  constructor(private repository: VehicleRepository) {}
  onSignup() {
    this.repository.saveDriverDetails(this.driver);
  }
}
