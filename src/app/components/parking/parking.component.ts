import { Component, OnInit } from '@angular/core';
import { ParkingService } from '../../services/parking.service';

@Component({
  selector: 'app-parking',
  templateUrl: './parking.component.html',
  styleUrls: ['./parking.component.scss']
})
export class ParkingComponent implements OnInit {
  currentLevel: number = 1;
  spots: any[] = [];

  constructor(private parkingService: ParkingService) {}

  ngOnInit() {
    this.loadSpots();
  }

  loadSpots() {
    this.parkingService.getPorts(this.currentLevel).subscribe((data: any) => {
      this.spots = data;
    });
  }

  switchLevel() {
    this.currentLevel = this.currentLevel === 1 ? 2 : 1;
    this.loadSpots();
  }

  reserveSpot(spotId: number) {
    this.parkingService.reservePort({ spotId }).subscribe(() => {
      this.loadSpots();
    });
  }
}
