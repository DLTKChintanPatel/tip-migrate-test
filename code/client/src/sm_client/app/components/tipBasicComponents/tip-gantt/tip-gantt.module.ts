import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TipGanttComponent } from './tip-gantt.component';
import { DxGanttModule } from 'devextreme-angular';

@NgModule({
    imports: [
        CommonModule,
        DxGanttModule,
        TipGanttComponent
    ],
    exports: [
        TipGanttComponent
    ]
})
export class TipGanttModule { }
