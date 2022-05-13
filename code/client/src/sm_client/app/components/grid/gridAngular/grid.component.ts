import { Component, Input } from '@angular/core';
import template from './grid.html'
// import DataSource from 'devextreme/data/data_source';

@Component({
  selector: 'tipgrid-angular',
  template: template
})



export class GridComponent {
  // @Input() gridColumns: Array<Column>;
  // @Input() dataSource: any;
  
  constructor() {
  }
}

// export interface Column {
//   caption: string;
//   dataField: string;
//   alignment: string;
//   dataType: string;
// }

// angular.module('grid')
//   .directive(
//     'grid',
//     downgradeComponent({component: GridComponent}) as angular.IDirectiveFactory
//   );