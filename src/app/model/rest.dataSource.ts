import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { VehicleModel } from './vehicle.model';
import { Observable } from 'rxjs';
import { drivermodel } from './driver.model';

@Injectable()
export class RestDataSource {
  public baseUrl = 'http://localhost:3500/';

  constructor(private http: HttpClient) {}

  getVehicles(): Observable<VehicleModel[]> {
    return this.http.get<VehicleModel[]>(this.baseUrl + 'vehicles');
  }

  saveVehicle(vehicle: any): Observable<VehicleModel> {
    console.log(vehicle);
    return this.http.post<VehicleModel>(this.baseUrl + 'vehicles', vehicle);
  }
  saveBooking(vehicle: any) {
    return this.http.post<VehicleModel>(this.baseUrl + 'orders', vehicle);
  }
  getBooked(): Observable<VehicleModel[]> {
    return this.http.get<VehicleModel[]>(this.baseUrl + 'orders');
  }

  saveDriverDetails(driver: drivermodel): Observable<drivermodel> {
    return this.http.post<drivermodel>(this.baseUrl + 'existingdriver', driver);
  }
  getDrivers(): Observable<drivermodel[]> {
    return this.http.get<drivermodel[]>(this.baseUrl + 'existingdriver');
  }
  removeVehicle(id: any): Observable<any> {
    return this.http.delete(`${this.baseUrl}orders/${id}`);
  }
}
