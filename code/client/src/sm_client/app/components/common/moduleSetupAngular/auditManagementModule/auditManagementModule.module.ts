import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { DxCheckBoxModule } from "devextreme-angular";
import { AuditManagementModuleComponent } from "./auditManagementModule.component";
@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule
    ],
    declarations: [
        AuditManagementModuleComponent
    ],
    exports: [
        AuditManagementModuleComponent
    ]
})

class AuditManagementModule { }
export {AuditManagementModule }