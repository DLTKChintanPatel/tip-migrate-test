// LINT_TAG EABEF5E5CE447DEFA6AB1E811B4DAEE4A27C0C85EF0F4A670FF5CF1A5C183A65
'use strict';
import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { SpcPastResultsQueryComponent } from "./spcPastResultsQuery.component";
import { spcPastResultsQueryState } from "./spcPastResultsQuery.state";
import { GridModule } from "../../../../tipBasicComponents/grid/grid.module";
import { FindFormModule } from "../../../../common/findFormAngular/genericFindForm/findForm.module";
import { WorkOrderFindFormModule } from "../../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { ReceiverFindFormModule } from "../../../../common/findFormAngular/receiverFindForm/receiverFindForm.module";
import { PartNumberFindFormModule } from "../../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { OperationFindFormModule } from "../../../../common/findFormAngular/operationFindForm/operationFindForm.module";
import { MachineCodeFindFormModule } from "../../../../common/findFormAngular/machineCodeFindForm/machineCodeFindForm.module";
import { LoginIdFindFormModule } from "../../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { WorkCenterFindFormModule } from "../../../../common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { TipDateFieldModule } from "../../../../tipBasicComponents/tip-date-field/tip-date-field.module";


@NgModule({
    imports: [
      CommonModule,
      FormsModule,
		TipTrimSpaceModule,
      GridModule,
      FindFormModule,
      WorkOrderFindFormModule,
      ReceiverFindFormModule,
      PartNumberFindFormModule,
      OperationFindFormModule,
      MachineCodeFindFormModule,
      LoginIdFindFormModule,
      WorkCenterFindFormModule,
      TipAttributeDirectivesModule,
      TipDateFieldModule,
      UIRouterModule.forChild({
        states: [
            spcPastResultsQueryState
        ]
      }),
    ],
    declarations: [SpcPastResultsQueryComponent]
  })

class SpcPastResultsQueryModule { }

export { SpcPastResultsQueryModule };
