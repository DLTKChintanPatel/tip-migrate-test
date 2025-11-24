import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AgGridModule } from 'ag-grid-angular';
import { TipAgGridComponent } from './tip-ag-grid.component';

@NgModule({
    declarations: [
        TipAgGridComponent
    ],
    imports: [
        CommonModule,
        AgGridModule
    ],
    exports: [
        TipAgGridComponent,
        AgGridModule
    ]
})
export class TipAgGridModule { }
