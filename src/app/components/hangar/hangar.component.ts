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
}
