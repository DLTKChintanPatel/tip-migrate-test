import { Injectable } from '@angular/core';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { FindFormGridInfo } from './findForm.types';

@Injectable({
  providedIn: 'root'
})
export class FindFormService {
  private gridInstanceList: GridComponent[] = [];
  private gridInfoList: FindFormGridInfo<any>[] = [];

  setGridInstance(grid: GridComponent): void {
    this.gridInstanceList.push(grid);
  }

  getGridInstance(): GridComponent {
    if(this.gridInstanceList.length > 0) {
      return this.gridInstanceList[this.gridInstanceList.length - 1];
    }
  }

  setGridInfo(gridInfo: FindFormGridInfo<any>): void {
    this.gridInfoList.push(gridInfo);
  }

  getGridInfo(): FindFormGridInfo<any> {
    if(this.gridInfoList.length > 0) {
      return this.gridInfoList[this.gridInfoList.length - 1];
    }
  }

  removeGridInstance(): void {
    if(this.gridInstanceList.length > 0) {
      this.gridInstanceList.pop();
    }
  }

  removeGridInfo(): void {
    if(this.gridInfoList.length > 0) {
      this.gridInfoList.pop();
    }
  }
}