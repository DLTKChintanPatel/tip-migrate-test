import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { DxCheckBoxModule } from "devextreme-angular";
import { AuditManagementModuleComponent } from "./auditManagementModule.component";

@NgModule({
    imports: [
        CommonModule,
        BrowserModule,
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

class AuditManagementModuleModule { }
export {AuditManagementModuleModule }