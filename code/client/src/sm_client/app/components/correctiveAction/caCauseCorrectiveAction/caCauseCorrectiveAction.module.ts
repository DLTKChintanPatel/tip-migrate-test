import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { CaCauseCorrectiveActionComponent } from "./caCauseCorrectiveAction.component";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAdminUiDrawerModule } from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { DxHtmlEditorModule, DxTextBoxModule } from "devextreme-angular";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { ReassigneeFindFormModule } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { TipValidationTypeInfoModule } from "../../tipBasicComponents/tip-validation-type-info/tip-validation-type-info.module";
import { DataSegmentFindFormModule } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { Ca6mPopUpModule } from "../ca6mPopUp/ca6mPopUp.module";
import { CaSupplierRecoveryPopUpModule } from '../caSupplierRecoveryPopUp/caSupplierRecoveryPopUp.module';

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        FormsModule,
        TipAdminUiDrawerModule,
        TipQaUiModule,
        TipUiSortableModule,
        TipInfoDrilldownModule,
        Ca6mPopUpModule,
        TipValidationTypeInfoModule,
        TipAttachmentBarModule,
        DataSegmentFindFormModule,
        ReassigneeFindFormModule,
        TipZoomMemoFormModule,
        DxTextBoxModule,
        DxHtmlEditorModule,
        CaSupplierRecoveryPopUpModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        CaCauseCorrectiveActionComponent
    ],
    exports: [
        CaCauseCorrectiveActionComponent
    ],
})
export class CaCauseCorrectiveActionModule { }
