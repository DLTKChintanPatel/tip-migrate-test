import { NgModule  } from "@angular/core";
import { CommonModule } from '@angular/common';
import { TipPivotGridComponent } from './tip-pivot-grid.component';
import { TipListCommonConfigModule } from '../tip-list-common-config/tip-list-common-config.module';
import { DxButtonModule, DxChartModule, DxPivotGridFieldChooserModule, DxPivotGridModule, DxSelectBoxModule } from 'devextreme-angular';

@NgModule({
  declarations: [
    TipPivotGridComponent
  ],
  imports: [
    CommonModule,
    DxPivotGridModule,
    DxButtonModule,
    DxSelectBoxModule,
    DxChartModule,
    DxPivotGridFieldChooserModule,
    TipListCommonConfigModule
    ],
  exports: [
    TipPivotGridComponent
  ]
,})
export class TipPivotGridModule { }
