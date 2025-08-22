import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RiSpecificCriteriaQueryModule } from './riSpecificCriteriaQuery/riSpecificCriteriaQuery.module';
import { RiSpecificCriteriaListModule } from './riSpecificCriteriaList/riSpecificCriteriaList.module';
import { RiSpecificCriteriaFormViewModule } from './riSpecificCriteriaFormView/riSpecificCriteriaFormView.module';
import { RiSpecificCriteria }  from './riSpecificCriteria.component';
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { FormsModule } from "@angular/forms";
import { PartNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { CustomerFindFormModule } from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { RiSpecificCriteriaReviewModule } from "./riSpecificCriteriaReview/riSpecificCriteriaReview.module";
import { RiSpecificCriteriaUsageModule } from "./riSpecificCriteriaUsage/riSpecificCriteriaUsage.module";
import { ManufacturerFindFormModule } from "src/sm_client/app/components/common/findFormAngular/manufacturerFindForm/manufacturerFindForm.module";
import { SupplierFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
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
        RiSpecificCriteria
    ],
})
class RiSpecificCriteriaModule { }

export { RiSpecificCriteriaModule };
