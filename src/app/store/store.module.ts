import { ModelModule } from './../model/model.module';
import { NgModule } from '@angular/core';
import { HomeComponent } from './home.component';
import { VehicleRepository } from '../model/vehicles.repository';
import { CommonModule } from '@angular/common';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { validationFormComponent } from './validationForm.component';
import { FormsModule } from '@angular/forms';
import { AuthFormComponent } from '../model/form-auth.component';
import { LoginSignComponent } from './loginsign.component';
import { IntroComponent } from './intro.component';
import { BookingDetailsComponent } from './bookingDetails.component';
import { LoginComponent } from './login.component';
import { SignUpComponent } from './signup.component';
import { BookingFormComponent } from './bookingForm.component';
import { SharedData } from './shared';
@NgModule({
  imports: [
    BrowserModule,
    ModelModule,
    RouterModule,
    CommonModule,
    FormsModule,
  ],

  exports: [
    HomeComponent,
    validationFormComponent,
    LoginSignComponent,
    IntroComponent,
    BookingDetailsComponent,
    LoginComponent,
    SignUpComponent,
    BookingFormComponent,
  ],
  declarations: [
    HomeComponent,

    validationFormComponent,
    LoginSignComponent,
    AuthFormComponent,
    IntroComponent,
    BookingDetailsComponent,
    LoginComponent,
    SignUpComponent,
    BookingFormComponent,
  ],
  providers: [],
})
export class StoreModule {}
