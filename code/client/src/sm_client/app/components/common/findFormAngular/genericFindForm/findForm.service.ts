import { Injectable } from '@angular/core';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';

@Injectable({
  providedIn: 'root'
})
export class FindFormService {
  private gridInstance: GridComponent;

  setGridInstance(grid: GridComponent): void {
    this.gridInstance = grid;
  }

  getGridInstance(): GridComponent {
    return this.gridInstance;
  }
}