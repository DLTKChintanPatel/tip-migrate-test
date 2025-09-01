import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { DxHtmlEditorModule, DxNumberBoxModule, DxTextBoxModule } from "devextreme-angular";
import { TipZoomMemoFormModule } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.module";
import { DmTaskCodeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/dmTaskCodeFindForm/dmTaskCodeFindForm.module";
import { TipTaskPlanCommonModule } from "src/sm_client/app/components/tipProcessComponents/tipTaskPlanCommon/tipTaskPlanCommon.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        TipZoomMemoFormModule,
        DmTaskCodeFindFormModule,
        DxTextBoxModule,
        DxNumberBoxModule,
        TipTaskPlanCommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./dmTaskPlan.component').then(m => m., )
  }
]),
        DmTaskPlanComponent
    ],
})
export class DmTaskPlanModule {}