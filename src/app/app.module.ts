// app.module.ts
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router'; // ✅ Import this
import { AppComponent } from './app.component';
import { HomeComponent } from './store/home.component';
import { StoreModule } from './store/store.module';
import { HttpClientModule } from '@angular/common/http';
import { VehicleRepository } from './model/vehicles.repository';
import { RestDataSource } from './model/rest.dataSource';
import { validationFormComponent } from './store/validationForm.component';
import { LoginSignComponent } from './store/loginsign.component';
import { IntroComponent } from './store/intro.component';
import { BookingDetailsComponent } from './store/bookingDetails.component';
import { LoginComponent } from './store/login.component';
import { SignUpComponent } from './store/signup.component';
import { BookingFormComponent } from './store/bookingForm.component';
@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    StoreModule,

    RouterModule.forRoot([
      {
        path: '',
        component: IntroComponent,
      },
      {
        path: 'home',
        component: HomeComponent,
      },
      {
        path: 'admin',
        loadChildren: () =>
          import('./admin/admin.module').then((m) => m.AdminModule),
      },
      {
        path: 'validationform',
        component: validationFormComponent,
      },
      {
        path: 'login',
        component: LoginComponent,
      },
      {
        path: 'bookingform',
        component: BookingFormComponent,
      },
      {
        path: 'signup',
        component: SignUpComponent,
      },
      {
        path: 'bookingdetails',
        component: BookingDetailsComponent,
      },
      {
        path: 'loginsign',
        component: LoginSignComponent,
      },
      {
        path: '**',
        redirectTo: '/home',
      },
    ]),
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
