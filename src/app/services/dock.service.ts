import {Injectable, signal} from '@angular/core';
import {Dock} from '../models/dock.model';

@Injectable({
  providedIn: 'root'
})

export class DockService {
  private docks = signal<Dock[]>([]);

  constructor() {
    let testDocks: Dock[] = [];
    for (let i = 0; i < 10; i++) {
      let newDock: Dock = {
        id: i,
        size: "M",
        maintenance: false
      }
      testDocks.push(newDock);
    }
    this.docks.set(testDocks);
  }

  public getDocks() {
    return this.docks;
  }
}
