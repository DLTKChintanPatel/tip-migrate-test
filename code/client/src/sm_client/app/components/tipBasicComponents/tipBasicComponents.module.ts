import { NgModule } from "@angular/core";

import { BrowserModule } from '@angular/platform-browser';
import { DxDataGridModule } from "devextreme-angular";
import GridComponent from "./grid/grid.component";

@NgModule({
    imports: [
        BrowserModule,
        DxDataGridModule,
    ],
    declarations: [GridComponent],
    exports: [
        GridComponent
    ]
})
class TipBasicComponentsModule { }

export { TipBasicComponentsModule };