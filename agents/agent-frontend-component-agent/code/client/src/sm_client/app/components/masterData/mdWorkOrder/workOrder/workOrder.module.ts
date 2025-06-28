import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { ContractFindFormModule } from "../../../common/findFormAngular/contractFindForm/contractFindForm.module";
import { CustomerFindFormModule } from "../../../common/findFormAngular/customerFindForm/customerFindForm.module";
import { LoginIdFindFormModule } from "../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { PartNumberFindFormModule } from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { ProductGroupFindFormModule } from "../../../common/findFormAngular/productGroupFindForm/productGroupFindForm.module";
import { ProductSubGroupFindFormModule } from "../../../common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.module";
import { ProjectFindFormModule } from "../../../common/findFormAngular/projectFindForm/projectFindForm.module";
import { RouteCodeFindFormModule } from "../../../common/findFormAngular/routeCodeFindForm/routeCodeFindForm.module";
import { WorkOrderFindFormModule } from "../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { TipInfoDrilldownModule } from "../../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { WorkOrderComponent } from "./workOrder.component";
import { workOrderState } from "./workOrder.state";
import { TipDateFieldModule } from "../../../tipBasicComponents/tip-date-field/tip-date-field.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        TipInfoDrilldownModule,
        WorkOrderFindFormModule,
        PartNumberFindFormModule,
        ContractFindFormModule,
        ProjectFindFormModule,
        ProductGroupFindFormModule,
        CustomerFindFormModule,
        RouteCodeFindFormModule,
        LoginIdFindFormModule,
        ProductSubGroupFindFormModule,
        TipAttributeDirectivesModule,
        TipDateFieldModule,
        UIRouterModule.forChild({
            states: [
                workOrderState
              ]
        })

    ],
    declarations: [
        WorkOrderComponent
    ],
    
})
class WorkOrderModule {};

export { WorkOrderModule };