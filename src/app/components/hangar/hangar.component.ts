import {Component, effect, inject} from '@angular/core';
import {DockService} from '../../services/dock.service';
import {NgStyle} from '@angular/common';
import {Dock} from '../../models/dock.model';
import { Router } from '@angular/router';
import {TranslatePipe} from '@ngx-translate/core';
import translate from 'translate';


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
  private router = inject(Router);
  protected docksSignal = this.dockService.getDocks;
  protected docks: Dock[] = [];

  currentLevel: number = 1;


  constructor() {
    effect(() => {
      const docks = this.docksSignal();

      if (docks.length > 0) {
        console.log('Docks loaded:', docks);
        this.docks = docks;
      }
    });
  }

  reserveDock(dockId: number){
    this.router.navigate(['/make-reservation'], { queryParams: { dockId } });
  }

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
    return this.docks.filter(dock => dock.level === this.currentLevel);
  }

  switchLevel(level: number): void {
    this.currentLevel = level;
  }

  protected readonly translate = translate;
}
