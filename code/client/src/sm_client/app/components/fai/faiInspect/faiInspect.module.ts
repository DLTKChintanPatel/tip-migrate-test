import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { faiInspectState } from "./faiInspect.state";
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
        UIRouterModule.forChild({
            states: [faiInspectState]
        }),
        StandardTextFindFormModule,
        PartNumberFindFormModule,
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