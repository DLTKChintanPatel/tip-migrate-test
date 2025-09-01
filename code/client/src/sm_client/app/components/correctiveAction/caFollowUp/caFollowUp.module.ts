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
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipAdminUiDrawerModule } from "src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipQaUiModule } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { TipInfoDrilldownModule } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipValidationTypeInfoModule } from "src/sm_client/app/components/tipBasicComponents/tip-validation-type-info/tip-validation-type-info.module";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { DataSegmentFindFormModule } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { ReassigneeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { DxHtmlEditorModule, DxTextBoxModule } from "devextreme-angular";
import { TipZoomMemoFormModule } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.module";
// Ca6mPopUpModule import removed - was incorrectly importing from component file

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        FormsModule,
        TipAdminUiDrawerModule,
        TipQaUiModule,
        TipUiSortableModule,
        TipInfoDrilldownModule,
        TipValidationTypeInfoModule,
        TipAttachmentBarModule,
        DataSegmentFindFormModule,
        ReassigneeFindFormModule,
        TipZoomMemoFormModule,
        DxTextBoxModule,
        // Ca6mPopUpModule removed - module was deleted by Angular migration
        DxHtmlEditorModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./caFollowUp.component').then(m => m., )
  }
]),
        CaFollowUpComponent
    ],
    exports: [
        ],
})
export class CaFollowUpModule { }