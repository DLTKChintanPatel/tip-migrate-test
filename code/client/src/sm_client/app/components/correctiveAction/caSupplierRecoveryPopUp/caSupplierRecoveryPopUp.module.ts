import { CommonModule } from "@angular/common";
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { DxHtmlEditorModule } from "devextreme-angular";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipAuditTrailModule } from "../../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";
import { CaSupplierRecoveryPopUpComponent } from "./caSupplierRecoveryPopUp.component";
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        FormsModule,
        BrowserModule,
        CommonModule,
        GridModule,
        TipAuditTrailModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        TipDateFieldModule,
        TipAttributeDirectivesModule,
        CaSupplierRecoveryPopUpComponent
    ],
    exports: [
        CaSupplierRecoveryPopUpComponent
    ],
})
class CaSupplierRecoveryPopUpModule { }

export { CaSupplierRecoveryPopUpModule };