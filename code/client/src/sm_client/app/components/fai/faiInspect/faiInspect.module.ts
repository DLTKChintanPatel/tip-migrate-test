import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { faiInspectState } from ...;
import { FaiInspectComponent } from "./faiInspect.component";
import { FormsModule } from "@angular/forms";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { StandardTextFindFormModule } from "../../common/findFormAngular/standardTextFindForm/standardTextFindForm.module";
import { PartNumberFindFormModule } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { WorkOrderFindFormModule } from "../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { OperationFindFormModule } from "../../common/findFormAngular/operationFindForm/operationFindForm.module";
import { FactoryFindFormModule } from "../../common/findFormAngular/factoryFindForm/factoryFindForm.module";
import { LoginIdFindFormModule } from "../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";

@NgModule({
    imports: [
        CommonModule,
        TipQaUiModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        StandardTextFindFormModule,PartNumberFindFormModule,
        WorkOrderFindFormModule,
        OperationFindFormModule,
        FactoryFindFormModule,
        LoginIdFindFormModule,
        TipZoomMemoFormModule
    ], 
    declarations: [FaiInspectComponent]
})
class FaiInspectModule {}; 
export { FaiInspectModule };