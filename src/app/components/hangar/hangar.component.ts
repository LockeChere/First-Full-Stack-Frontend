import {Component, effect, inject} from '@angular/core';
import {DockService} from '../../services/dock.service';
import {NgStyle} from '@angular/common';
import {Dock} from '../../models/dock.model';
import { Router } from '@angular/router';
import {TranslatePipe} from '@ngx-translate/core';
import translate from 'translate';
import {ReservationService} from '../../services/reservation.service';


@Component({
  selector: 'app-hangar',
  imports: [
    NgStyle,
    TranslatePipe,

],
  templateUrl: './hangar.component.html',
  styleUrl: './hangar.component.scss'
})
export class HangarComponent {
  private dockService = inject(DockService)
  private reservationService = inject(ReservationService)
  private router = inject(Router);
  protected docksSignal = this.dockService.getDocks;
  protected docks: Dock[] = [];

  currentLevel: number = 1;


  constructor() {
    effect(() => {
      const docks = this.docksSignal();

      if (docks.length > 0) {
        this.docks = docks;
        console.log('Docks loaded:', this.docks);
        for (const dock of this.docks) {
          this.reservationService.getActiveReservationByDockId(dock.id).subscribe({
            next: (resData) => {
              if (resData.length > 0) {
                dock.currentReservation = resData[0];
              }
            }
          });
        }
      }
    });
  }

  reserveDock(dockId: number){
    this.router.navigate(['/make-reservation'], { queryParams: { dockId } });
  } //DEZE MOET

  getItemStyle(index: number, totalItems: number) { // gets the angle of the rotation
    const angle = (360 / totalItems) * index;
    return {
      transform: `
      translate(-50%, -50%)
      rotate(${angle}deg)
      translateX(20rem)
      rotate(${-angle}deg)
    `,
      transformOrigin: 'center'
    };
  }

  get filteredDocks() {
    return this.dockService.returnFilteredDocks(this.currentLevel);
  }

  switchLevel(level: number): void {
    this.currentLevel = level;
  }

  protected readonly translate = translate;
}
