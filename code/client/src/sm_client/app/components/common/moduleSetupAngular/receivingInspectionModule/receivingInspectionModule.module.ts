import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { DxCheckBoxModule } from "devextreme-angular";
import { ReceivingInspectionModuleComponent } from "./receivingInspectionModule.component";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule
    ],
    declarations: [
        ReceivingInspectionModuleComponent
    ],
    exports: [
        ReceivingInspectionModuleComponent
    ]
})

class ReceivingInspectionModule { }
export {ReceivingInspectionModule }