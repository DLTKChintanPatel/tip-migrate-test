import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { FindFormGridInfo } from './findForm.types';

@Injectable({
  providedIn: 'root'
})
export class FindFormService {
  private gridInstance: GridComponent;
  private gridInfo: FindFormGridInfo<any>;

  setGridInstance(grid: GridComponent): void {
    this.gridInstance = grid;
  }

  getGridInstance(): GridComponent {
    return this.gridInstance;
  }

  setGridInfo(gridInfo: FindFormGridInfo<any>): void {
    this.gridInfo = gridInfo;
  }

  getGridInfo(): FindFormGridInfo<any> {
    return this.gridInfo;
  }
}