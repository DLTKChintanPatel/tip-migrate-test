import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TipGanttComponent } from './tip-gantt.component';
import { DxGanttModule } from 'devextreme-angular';

@NgModule({
  declarations: [
    TipGanttComponent
  ],
  imports: [
    CommonModule,
    DxGanttModule
    ],
  exports: [
    TipGanttComponent
  ]
})
export class TipGanttModule { }
