import { Component, OnInit } from '@angular/core';
import {NgForOf, NgStyle} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {TranslatePipe} from '@ngx-translate/core';

interface Dock {
  id: number;
  size: 'S' | 'M' | 'L';
  angle: number;
  level: number;
}

@Component({
  selector: 'app-hangar',
  templateUrl: './hangar.component.html',
  imports: [
    NgStyle,
    FormsModule,
    NgForOf,
    TranslatePipe
  ],
  styleUrls: ['./hangar.component.scss']
})
export class HangarComponent implements OnInit {
  levels: number[] = [1, 2];
  selectedLevel: number = 1;

  allDockPositions: Dock[] = [
    { id: 100, angle: 270, size: 'L', level: 1 }, // 12u
    { id: 101, angle: 300, size: 'S', level: 1 }, // 1u
    { id: 102, angle: 330, size: 'M', level: 1 }, // 2u
    { id: 103, angle: 0,   size: 'L', level: 1 }, // 3u
    { id: 104, angle: 30,  size: 'M', level: 1 }, // 4u
    { id: 105, angle: 60,  size: 'S', level: 1 }, // 5u
    { id: 106, angle: 90,  size: 'L', level: 1 }, // 6u
    { id: 107, angle: 120, size: 'S', level: 1 }, // 7u
    { id: 108, angle: 150, size: 'M', level: 1 }, // 8u
    { id: 109, angle: 180, size: 'L', level: 1 }, // 9u
    { id: 110, angle: 210, size: 'M', level: 1 }, // 10u
    { id: 111, angle: 240, size: 'S', level: 1 }, // 11u
    { id: 200, angle: 270, size: 'L', level: 2 }, // 12u
    { id: 201, angle: 300, size: 'S', level: 2 }, // 1u
    { id: 202, angle: 330, size: 'M', level: 2 }, // 2u
    { id: 203, angle: 0,   size: 'L', level: 2 }, // 3u
    { id: 204, angle: 30,  size: 'M', level: 2 }, // 4u
    { id: 205, angle: 60,  size: 'S', level: 2 }, // 5u
    { id: 206, angle: 90,  size: 'L', level: 2 }, // 6u
    { id: 207, angle: 120, size: 'S', level: 2 }, // 7u
    { id: 208, angle: 150, size: 'M', level: 2 }, // 8u
    { id: 209, angle: 180, size: 'L', level: 2 }, // 9u
    { id: 210, angle: 210, size: 'M', level: 2 }, // 10u
    { id: 211, angle: 240, size: 'S', level: 2 }  // 11u
  ];

  dockPositions: Dock[] = [];

  constructor() { }

  ngOnInit(): void {
    this.filterDocks();
  }

  onLevelChange(): void {
    console.log('Level changed to:', this.selectedLevel);
    this.filterDocks();
  }

  filterDocks(): void {
    this.dockPositions = this.allDockPositions.filter(dock => dock.level === this.selectedLevel);
    console.log(`Loading level ${this.selectedLevel} with docks:`, this.dockPositions);
  }

  dockTrackBy(index: number, dock: Dock): number {
    return dock.id;
  }
}
