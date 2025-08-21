import { Component } from '@angular/core';
import { RestDataSource } from '../model/rest.dataSource';
import { VehicleRepository } from '../model/vehicles.repository';
import { Router } from '@angular/router';

@Component({
  selector: 'login',
  templateUrl: 'login.component.html',
})
export class LoginComponent {
  email: string = '';
  password: string = '';

  constructor(private respository: VehicleRepository, private router: Router) {}
  onLogin() {
    console.log(this.email);
    const isValidDriver = this.respository.checkExistingDriver(
      this.email,
      this.password
    );

    if (isValidDriver) {
      console.log('login successful');
      this.router.navigateByUrl('/home');
    } else {
      console.log('driver not correct');
    }
  }
}
