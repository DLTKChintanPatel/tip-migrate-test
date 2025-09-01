// // LINT_TAG 431E1FB8E8017EEC9BD4190AE9B8E7CB5654B29B1E2C6E3092ED77F1715A0836

'use strict';
import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router"; 
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { OperationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.module";
import { RouteCodeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/routeCodeFindForm/routeCodeFindForm.module";
import { ReassigneeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { DxCheckBoxModule, DxHtmlEditorModule } from "devextreme-angular";
import { TipAttachmentBarModule } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        GridModule,
        ReassigneeFindFormModule,
        DxCheckBoxModule,
        DxHtmlEditorModule,
        TipAttachmentBarModule,
        //child modules
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./mdManufacturingPlanApproval.component').then(m => m., )
  }
]),
        MdManufacturingPlanApprovalComponent
    ],
})

class MdManufacturingPlanApprovalModule { }

export { MdManufacturingPlanApprovalModule };
