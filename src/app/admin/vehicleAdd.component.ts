import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  NgForm,
  ɵInternalFormsSharedModule,
} from '@angular/forms';
import { VehicleRepository } from '../model/vehicles.repository';
import { VehicleModel } from '../model/vehicle.model';

@Component({
  selector: 'vehicle-add',
  templateUrl: 'vehicleAdd.component.html',
})
/* export class vehicleAddComponent {
  vehicleForm: FormGroup;
  constructor(private fb: FormBuilder, private vehicleRepo: VehicleRepository) {
    this.vehicleForm = this.fb.group({
      vehicleNo: [null],
      status: [''],
      model: [''],
      pricePerKm: [null],
      seater: [null],
      category: [''],
      driverName: [''],
      driverNumber: [null],
    });
  }

  onSubmit() {
    console.log(this.vehicleForm.value);
    this.vehicleRepo.saveVehicle(this.vehicleForm.value);
    this.vehicleForm.reset(); // Optional: reset form after submission
  }
}
 */
export class VehicleAddComponent {
  constructor(private vehiclerepo: VehicleRepository) {}
  vehicle = new VehicleModel();

  onSubmit(myForm: NgForm) {
    // console.log(this.vehicle);
    this.vehiclerepo.saveVehicle(this.vehicle);
  }
}
