import { Injectable } from '@angular/core';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { FindFormGridInfo } from './findForm.types';

@Injectable({
  providedIn: 'root'
})
export class FindFormService {
  private gridInstanceList: GridComponent[] = [];
  private rowSelectionKeys: string[] = [];

  setGridInstance(grid: GridComponent): void {
    this.gridInstanceList.push(grid);
  }

  getGridInstance(): GridComponent {
    if(this.gridInstanceList.length > 0) {
      return this.gridInstanceList[this.gridInstanceList.length - 1];
    }
  }

  setSelectionKey(rowSelectionKey: string): void {
    this.rowSelectionKeys.push(rowSelectionKey);
  }

  getSelectionKey(): string {
    if(this.rowSelectionKeys.length > 0) {
      return this.rowSelectionKeys[this.rowSelectionKeys.length - 1];
    }
  }

  removeGridInstance(): void {
    if(this.gridInstanceList.length > 0) {
      this.gridInstanceList.pop();
    }
  }

  removeSelectionKey(): void {
    if(this.rowSelectionKeys.length > 0) {
      this.rowSelectionKeys.pop();
    }
  }
}