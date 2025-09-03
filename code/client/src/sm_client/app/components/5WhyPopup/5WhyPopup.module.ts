import { NgModule  } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { Popup5WhyComponent } from "./5WhyPopup.component";
import { DxHtmlEditorModule } from "devextreme-angular";
import { RouterModule } from "@angular/router";
import { WhyPopUpAuditModule } from '../5WhyPopupAudit/5whyAuditTrail.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxHtmlEditorModule,
        WhyPopUpAuditModule;
        RouterModule.forChild([])  // Modal component - no routing needed
    ],
    declarations: [
        Popup5WhyComponent
    ],
    exports: [
        Popup5WhyComponent
    ]
})

export class FiveWhyPopUpModule {}

// Export alias for backward compatibility
export { FiveWhyPopUpModule as Popup5WhyModule };