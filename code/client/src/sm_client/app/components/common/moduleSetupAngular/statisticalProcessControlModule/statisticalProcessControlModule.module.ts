import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { DxCheckBoxModule } from "devextreme-angular";
import { StatisticalProcessControlModuleComponent } from "./statisticalProcessControlModule.component";

@NgModule({
    imports: [
        CommonModule,
        BrowserModule,
        FormsModule,
        DxCheckBoxModule,
    ],
    declarations: [
        StatisticalProcessControlModuleComponent
    ],
    exports: [
        StatisticalProcessControlModuleComponent
    ]
})

class StatisticalProcessControlModuleModule { }
export {StatisticalProcessControlModuleModule }