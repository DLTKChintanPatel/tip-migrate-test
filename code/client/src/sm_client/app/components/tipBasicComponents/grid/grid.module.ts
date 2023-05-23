import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from "@angular/forms";

import { DxButtonModule, DxDataGridModule } from "devextreme-angular";
import { GridComponent } from "./grid.component";
import { TipListCommonConfigModule } from "../tip-list-common-config/tip-list-common-config.module";

@NgModule({
    imports: [
        BrowserModule,
        CommonModule,
        FormsModule,
        DxDataGridModule,
        DxButtonModule,
        TipListCommonConfigModule
    ],
    declarations: [GridComponent],
    exports: [
        GridComponent
    ]
})
class GridModule { }

export { GridModule };
