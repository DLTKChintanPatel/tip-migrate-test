import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TipNavigationBarComponent } from './tip-nav-bar.component';
//import { TipPivotGridComponent } from './tip-pivot-grid.component';
//import { TipListCommonConfigModule } from '../tip-list-common-config/tip-list-common-config.module';
//import { DxButtonModule, DxChartModule, DxPivotGridFieldChooserModule, DxPivotGridModule, DxSelectBoxModule } from 'devextreme-angular';



@NgModule({
  declarations: [
    TipNavigationBarComponent
  ],
  imports: [
    CommonModule
  ],
  exports: [
    TipNavigationBarComponent
  ]
})
export class TipNavigationBarModule { }