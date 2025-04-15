import {Component, inject} from '@angular/core';
import {DockService} from '../../services/dock-service.service';
import {NgStyle} from '@angular/common';

@Component({
  selector: 'app-hangar',
  imports: [
    NgStyle
  ],
  templateUrl: './hangar.component.html',
  styleUrl: './hangar.component.scss'
})
export class HangarComponent {
  private dockService = inject(DockService)
  protected docks = this.dockService.getDocks();

  readonly dockPositions = [
    { id: 0, angle: 270, size: 'L' }, // 12u
    { id: 1, angle: 300, size: 'S' }, // 1u
    { id: 2, angle: 330, size: 'M' }, // 2u
    { id: 3, angle: 0,   size: 'L' }, // 3u
    { id: 4, angle: 30,  size: 'M' }, // 4u
    { id: 5, angle: 60,  size: 'S' }, // 5u
    { id: 6, angle: 90,  size: 'L' }, // 6u
    { id: 7, angle: 120, size: 'S' }, // 7u
    { id: 8, angle: 150, size: 'M' }, // 8u
    { id: 9, angle: 180, size: 'L' }, // 9u
    { id: 10, angle: 210, size: 'M' }, // 10u
    { id: 11, angle: 240, size: 'S' }  // 11u
  ];
}
