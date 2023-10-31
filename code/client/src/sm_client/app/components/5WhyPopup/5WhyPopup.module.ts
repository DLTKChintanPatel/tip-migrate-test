import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { Popup5WhyComponent } from "./5WhyPopup.component";
import { DxHtmlEditorModule } from "devextreme-angular";
import { AuditTrailModule } from "../complaintHandling/chAdministration/chModuleSetup/chType/chAuditTrail/auditTrail.module";



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxHtmlEditorModule,
        AuditTrailModule,
    ],
    declarations: [ Popup5WhyComponent ],
    exports: [
        Popup5WhyComponent
    ]
})

export class Popup5WhyModule {};