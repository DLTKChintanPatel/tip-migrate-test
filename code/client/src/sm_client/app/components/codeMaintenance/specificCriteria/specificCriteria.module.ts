import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { SpecificCriteriaQueryModule } from './specificCriteriaQuery/specificCriteriaQuery.module';
import { SpecificCriteriaListModule } from './specificCriteriaList/specificCriteriaList.module';
import { SpecificCriteriaFormViewModule } from './specificCriteriaFormView/specificCriteriaFormView.module';
import { SpecificCriteria }  from './specificCriteria.component';
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
// MIGRATION: State files will be converted to Angular Router routes
// import { specificCriteriaState } from ...;
import { FormsModule } from "@angular/forms";
import { PartNumberFindFormModule } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { OperationFindFormModule } from "../../common/findFormAngular/operationFindForm/operationFindForm.module";
import { CustomerFindFormModule } from "../../common/findFormAngular/customerFindForm/customerFindForm.module";
import { ProcessFindFormModule } from "../../common/findFormAngular/processFindForm/processFindForm.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { SpecificCriteriaReviewModule } from "./specificCriteriaReview/specificCriteriaReview.module";
import { SpecificCriteriaUsageModule } from "./specificCriteriaUsage/specificCriteriaUsage.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        SpecificCriteriaQueryModule,SpecificCriteriaListModule,
    SpecificCriteriaFormViewModule,
    SpecificCriteriaReviewModule,
    SpecificCriteriaUsageModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule,
    OperationFindFormModule,
    ProcessFindFormModule,
    CustomerFindFormModule,
    PartNumberFindFormModule,
    TipAttributeDirectivesModule,
  ],
  declarations: [ SpecificCriteria ],
  
})
class SpecificCriteriaModule { }

export { SpecificCriteriaModule };
