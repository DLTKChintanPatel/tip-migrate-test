import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { DxHtmlEditorModule, DxNumberBoxModule, DxTextBoxModule } from "devextreme-angular";
import { ReassigneeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { TipZoomMemoFormModule } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { TipTaskPlanCommonModule } from 'src/sm_client/app/components/tipProcessComponents/tipTaskPlanCommon/tipTaskPlanCommon.module';

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        FormsModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        TipZoomMemoFormModule,
        ReassigneeFindFormModule,
        DxTextBoxModule,
        DxNumberBoxModule,
        TipTaskPlanCommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./ncTaskPlan.component').then(m => m., )
  }
]),
        NcTaskPlanComponent
    ],
    exports: [
        ],
})
export class NcTaskPlanModule {}