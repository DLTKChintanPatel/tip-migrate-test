import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { FaiInspectComponent } from "./faiInspect.component";
import { FormsModule } from "@angular/forms";
import { TipQaUiModule } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { StandardTextFindFormModule } from "src/sm_client/app/components/common/findFormAngular/standardTextFindForm/standardTextFindForm.module";
import { PartNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { WorkOrderFindFormModule } from "src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { OperationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.module";
import { FactoryFindFormModule } from "src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.module";
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { TipZoomMemoFormModule } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.module';

@NgModule({
    imports: [
        CommonModule,
        TipQaUiModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        StandardTextFindFormModule, PartNumberFindFormModule,
        WorkOrderFindFormModule,
        OperationFindFormModule,
        FactoryFindFormModule,
        LoginIdFindFormModule,
        TipZoomMemoFormModule,
        FaiInspectComponent
    ],
})
class FaiInspectModule {}; 
export { FaiInspectModule };