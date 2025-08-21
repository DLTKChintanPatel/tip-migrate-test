// LINT_TAG 1FBED39CC1929ECA2E8DB409F39F943D84160DAED868CCAAA302C553E975F5A9
import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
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
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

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
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([]),
        SerialAssignComponent
    ],
})

class SerialAssignModule { }

export { SerialAssignModule };
