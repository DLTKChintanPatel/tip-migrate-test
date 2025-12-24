import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// BrowserModule removed - should only be used in app.module.ts
import { FormsModule } from "@angular/forms";

import { DxButtonModule, DxDataGridModule } from "devextreme-angular";
import { GridComponent } from "./grid.component";
import { TipListCommonConfigModule } from '../tip-list-common-config/tip-list-common-config.module';

@NgModule({
    imports: [
        // BrowserModule removed - CommonModule is sufficient for feature modules
        CommonModule,
        FormsModule,
        DxDataGridModule,
        DxButtonModule,
        TipListCommonConfigModule,
        GridComponent  // Import standalone component instead of declaring
    ],
    declarations: [
        // GridComponent removed - standalone components cannot be declared
    ],
    exports: [
        GridComponent
    ]
})
export class GridModule { }
