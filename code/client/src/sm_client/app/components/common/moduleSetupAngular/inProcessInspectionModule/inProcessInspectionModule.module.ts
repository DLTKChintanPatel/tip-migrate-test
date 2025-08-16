import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { DxCheckBoxModule } from "devextreme-angular";
import { InProcessInspectionModuleComponent } from "./inProcessInspectionModule.component";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule
    ],
    declarations: [
        InProcessInspectionModuleComponent
    ],
    exports: [
        InProcessInspectionModuleComponent
    ]
})

class InProcessInspectionModule { }
export {InProcessInspectionModule }