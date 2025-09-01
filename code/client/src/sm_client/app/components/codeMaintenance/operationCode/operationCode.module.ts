// LINT_TAG C46D9D6759A14550DAF87692E6413D2B647337DEAC5C01A9636963F9ABEB4D6A
'use strict';
import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router"; 
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { OperationCustomDataCaptureModule } from "./operationCustomDataCapture/operationCustomDataCapture.module";
import { OperationCodeListModule } from "./operationCodeList/operationCodeList.module";
import { OperationCodeQueryModule } from "./operationCodeQuery/operationCodeQuery.module";
import { DxCheckBoxModule } from "devextreme-angular";
import { OperationCodeSkillLevelRelationModule } from "./operationCodeSkillLevelRelation/operationCodeSkillLevelRelation.module";
import { OperationCodeApprovalsModule } from "./operationCodeApprovals/operationCodeApprovals.module";
import { OperationCodeDefectRelationModule } from "./operationCodeDefectRelation/operationCodeDefectRelation.module";
import { OperationCodeDetailsModule } from './operationCodeDetails/operationCodeDetails.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        GridModule,
        //child modules
        OperationCodeQueryModule,
        OperationCodeListModule,
        OperationCustomDataCaptureModule,
        OperationCodeSkillLevelRelationModule,
        OperationCodeApprovalsModule,
        OperationCodeDefectRelationModule,
        OperationCodeDetailsModule,
        DxCheckBoxModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./operationCode.component').then(m => m.OperationCustomDataCaptureModule)
  }
]),
        OperationCodeComponent
    ],
})

class OperationCodeModule { }

export { OperationCodeModule };

