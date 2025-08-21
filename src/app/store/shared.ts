import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SharedData {
  private fleetManagerData = new BehaviorSubject<any[]>([]);
  dataToFleetManager$ = this.fleetManagerData.asObservable();

  dataToBeSharedToFleetManager(data: any) {
    this.fleetManagerData.next(data);
    console.log('Shared data:', data);
  }
}
