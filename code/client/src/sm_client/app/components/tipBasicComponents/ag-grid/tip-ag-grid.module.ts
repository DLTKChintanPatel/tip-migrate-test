import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AgGridModule } from 'ag-grid-angular';
import { TipAgGridComponent } from './tip-ag-grid.component';

/**
 * TIP AG Grid Module
 *
 * Module for the TIP AG Grid component that replaces DevExtreme grids.
 * Import this module in any module that needs to use the tip-ag-grid component.
 *
 * Example usage:
 * ```
 * import { TipAgGridModule } from './components/tipBasicComponents/ag-grid/tip-ag-grid.module';
 *
 * @NgModule({
 *   imports: [
 *     CommonModule,
 *     TipAgGridModule
 *   ]
 * })
 * export class MyModule { }
 * ```
 */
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
