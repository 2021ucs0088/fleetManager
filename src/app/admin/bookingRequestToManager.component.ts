import { Component, OnInit } from '@angular/core';
import { SharedData } from '../store/shared';

@Component({
  selector: 'booking-request',
  templateUrl: 'bookingRequestToManager.component.html',
})
export class BoookingRequestToManagerComponent implements OnInit {
  dataGettingFromDriver: any = [];

  constructor(private shared: SharedData) {}

  ngOnInit() {
    this.shared.dataToFleetManager$.subscribe((data) => {
      this.dataGettingFromDriver = data;
      console.log('Received data:', data);
    });
  }
}
