import { NgModule } from "@angular/core";
import { TipPopupGridComponent } from "./tip-popup-grid.component";
import { GridModule } from "../grid/grid.module";
import { CommonModule } from "@angular/common";

@NgModule({
    imports: [
        CommonModule,
        GridModule
    ],
    declarations: [ TipPopupGridComponent ],
    exports: [
        TipPopupGridComponent
    ]
})
export class TipPopupGridModule {};