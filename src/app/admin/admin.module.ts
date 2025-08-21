import { Component, NgModule } from '@angular/core';
import { AdminComponent } from './admin.component';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { VehicleAddComponent } from './vehicleAdd.component';
import { BoookingRequestToManagerComponent } from './bookingRequestToManager.component';

let routing = RouterModule.forChild([
  {
    path: 'main',
    component: AdminComponent,
    children: [
      { path: 'addvehicle', component: VehicleAddComponent },
      { path: 'bookings', component: BoookingRequestToManagerComponent },
    ],
  },
]);

@NgModule({
  imports: [CommonModule, routing, FormsModule],
  exports: [],
  declarations: [
    AdminComponent,
    VehicleAddComponent,
    BoookingRequestToManagerComponent,
  ],
  providers: [],
})
export class AdminModule {}
