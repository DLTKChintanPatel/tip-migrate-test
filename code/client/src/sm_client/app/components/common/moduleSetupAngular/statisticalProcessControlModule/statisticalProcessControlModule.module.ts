import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { DxCheckBoxModule } from "devextreme-angular";
import { StatisticalProcessControlModuleComponent } from "./statisticalProcessControlModule.component";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule
    ],
    declarations: [
        StatisticalProcessControlModuleComponent
    ],
    exports: [
        StatisticalProcessControlModuleComponent
    ]
})

class StatisticalProcessControlModule { }
export {StatisticalProcessControlModule }