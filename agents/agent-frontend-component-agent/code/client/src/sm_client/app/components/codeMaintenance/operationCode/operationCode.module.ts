// LINT_TAG C46D9D6759A14550DAF87692E6413D2B647337DEAC5C01A9636963F9ABEB4D6A
'use strict';
import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular"; 
import { TipAttributeDirectivesModule } from '../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { OperationCodeComponent } from "./operationCode.component";
import { operationCodeState } from "./operationCode.state";
import { OperationCustomDataCaptureModule } from "./operationCustomDataCapture/operationCustomDataCapture.module";
import { OperationCodeListModule } from "./operationCodeList/operationCodeList.module";
import { OperationCodeQueryModule } from "./operationCodeQuery/operationCodeQuery.module";
import { DxCheckBoxModule } from "devextreme-angular";
import { OperationCodeSkillLevelRelationModule } from "./operationCodeSkillLevelRelation/operationCodeSkillLevelRelation.module";
import { OperationCodeApprovalsModule } from "./operationCodeApprovals/operationCodeApprovals.module";
import { OperationCodeDefectRelationModule } from "./operationCodeDefectRelation/operationCodeDefectRelation.module";
import { OperationCodeDetailsModule } from "./operationCodeDetails/operationCodeDetails.module";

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
      UIRouterModule.forChild({
        states: [
          operationCodeState
        ]
      }),
    ],
    declarations: [OperationCodeComponent]
  })

class OperationCodeModule { }

export { OperationCodeModule };



