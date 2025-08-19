import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { ContractFindFormModule } from "../../../common/findFormAngular/contractFindForm/contractFindForm.module";
import { CustomerFindFormModule } from "../../../common/findFormAngular/customerFindForm/customerFindForm.module";
import { LoginIdFindFormModule } from "../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { PartNumberFindFormModule } from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { ProductGroupFindFormModule } from "../../../common/findFormAngular/productGroupFindForm/productGroupFindForm.module";
import { ProjectFindFormModule } from "../../../common/findFormAngular/projectFindForm/projectFindForm.module";
import { RouteCodeFindFormModule } from "../../../common/findFormAngular/routeCodeFindForm/routeCodeFindForm.module";
import { WorkOrderFindFormModule } from "../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { TipInfoDrilldownModule } from "../../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { WOPriorityComponent } from "./woPriority.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { woPriorityState } from ...;


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        ContractFindFormModule,
        ProjectFindFormModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [
        WOPriorityComponent
    ],
})
class WOPriorityModule {};

export { WOPriorityModule };