import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { RiSpecificCriteriaQueryModule } from './riSpecificCriteriaQuery/riSpecificCriteriaQuery.module';
import { RiSpecificCriteriaListModule } from './riSpecificCriteriaList/riSpecificCriteriaList.module';
import { RiSpecificCriteriaFormViewModule } from './riSpecificCriteriaFormView/riSpecificCriteriaFormView.module';
import { RiSpecificCriteria }  from './riSpecificCriteria.component';
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { riSpecificCriteriaState } from "./riSpecificCriteria.state";
import { FormsModule } from "@angular/forms";
import { PartNumberFindFormModule } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { CustomerFindFormModule } from "../../common/findFormAngular/customerFindForm/customerFindForm.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { RiSpecificCriteriaReviewModule } from "./riSpecificCriteriaReview/riSpecificCriteriaReview.module";
import { RiSpecificCriteriaUsageModule } from "./riSpecificCriteriaUsage/riSpecificCriteriaUsage.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { ManufacturerFindFormModule } from "../../common/findFormAngular/manufacturerFindForm/manufacturerFindForm.module";
import { SupplierFindFormModule } from "../../common/findFormAngular/supplierFindForm/supplierFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    GridModule,
    UIRouterModule.forChild({
      states: [
        riSpecificCriteriaState
      ]
    }),
    RiSpecificCriteriaQueryModule,
    RiSpecificCriteriaListModule,
    RiSpecificCriteriaFormViewModule,
    RiSpecificCriteriaReviewModule,
    RiSpecificCriteriaUsageModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule,
    PartNumberFindFormModule,
    CustomerFindFormModule,
    SupplierFindFormModule,
    ManufacturerFindFormModule,
    TipAttributeDirectivesModule,
  ],
  declarations: [ RiSpecificCriteria ],
  
})
class RiSpecificCriteriaModule { }

export { RiSpecificCriteriaModule };
