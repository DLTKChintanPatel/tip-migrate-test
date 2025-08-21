import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { DxCheckBoxModule, DxHtmlEditorModule, DxTextBoxModule } from "devextreme-angular";
import { CorrectiveActionFindFormModule } from "../../common/findFormAngular/correctiveActionFindForm/correctiveActionFindForm.module";
import { PartNumberFindFormModule } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { ReassigneeFindFormModule } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAdminUiDrawerModule } from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { NcDiscrepancyComponent } from "./ncDiscrepancy.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { DataSegmentFindFormModule } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { LoginIdFindFormModule } from "../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { NcTypeListModalModule } from '../../common/ncTypeListModal/ncTypeListModal.module';

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        FormsModule,
        TipAdminUiDrawerModule,
        TipQaUiModule,
        TipUiSortableModule,
        DxCheckBoxModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        TipZoomMemoFormModule,
        PartNumberFindFormModule,
        CorrectiveActionFindFormModule,
        LoginIdFindFormModule,
        ReassigneeFindFormModule,
        DataSegmentFindFormModule,
        DxTextBoxModule,
        NcTypeListModalModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [
        NcDiscrepancyComponent
    ],
    exports: [
        NcDiscrepancyComponent
    ],})
export class NcDiscrepancyModule {}