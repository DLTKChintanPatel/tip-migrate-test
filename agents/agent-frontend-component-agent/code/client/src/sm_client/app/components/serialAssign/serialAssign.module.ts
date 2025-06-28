// LINT_TAG 1FBED39CC1929ECA2E8DB409F39F943D84160DAED868CCAAA302C553E975F5A9
import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { CustomerFindFormModule } from "../common/findFormAngular/customerFindForm/customerFindForm.module";
import { FindFormModule } from "../common/findFormAngular/genericFindForm/findForm.module";
import { ItemMasterControlFindFormModule } from "../common/findFormAngular/itemMasterControlForm/itemMasterControlForm.module";
import { OperationFindFormModule } from "../common/findFormAngular/operationFindForm/operationFindForm.module";
import { PartNumberFindFormModule } from "../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { WorkOrderFindFormModule } from "../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { TipZoomMemoFormModule } from "../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { GridModule } from "../tipBasicComponents/grid/grid.module";
import { TipQaUiModule } from "../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { SerialAssignComponent } from "./serialAssign.component";
import { serialAssignState } from "./serialAssign.state";


@NgModule({
    imports: [
      CommonModule,
      FormsModule,
		TipTrimSpaceModule,
      GridModule,
      FindFormModule,
      TipZoomMemoFormModule,
      ItemMasterControlFindFormModule,
      OperationFindFormModule,
      WorkOrderFindFormModule,
      CustomerFindFormModule,
      PartNumberFindFormModule,
      TipQaUiModule,
      UIRouterModule.forChild({
        states: [
            serialAssignState
        ]
      }),
    ],
    declarations: [SerialAssignComponent]
  })

class SerialAssignModule { }

export { SerialAssignModule };
