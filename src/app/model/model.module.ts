import { RestDataSource } from './rest.dataSource';
import { HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { VehicleRepository } from './vehicles.repository';
import { Cart } from './cart.model';
import { AuthFormComponent } from './form-auth.component';
import { drivermodel } from './driver.model';

@NgModule({
  imports: [HttpClientModule],
  declarations: [],
  exports: [],
  providers: [
    RestDataSource,
    VehicleRepository,
    Cart,
    drivermodel,
    AuthFormComponent,
  ],
})
export class ModelModule {}
