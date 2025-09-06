import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { SpecificcriteriaqueryModule } from './specificCriteriaQuery/specificCriteriaQuery.module';
import { SpecificcriterialistModule } from './specificCriteriaList/specificCriteriaList.module';
import { SpecificCriteriaFormViewModule } from './specificCriteriaFormView/specificCriteriaFormView.module';
import { SpecificCriteria }  from './specificCriteria.component';
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { FormsModule } from "@angular/forms";
import { PartNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { OperationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.module";
import { CustomerFindFormModule } from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.module";
import { ProcessFindFormModule } from "src/sm_client/app/components/common/findFormAngular/processFindForm/processFindForm.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { SpecificcriteriareviewModule } from "./specificCriteriaReview/specificCriteriaReview.module";
import { SpecificcriteriausageModule } from "./specificCriteriaUsage/specificCriteriaUsage.module";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        SpecificcriteriaqueryModule, SpecificcriterialistModule,
        SpecificCriteriaFormViewModule,
        SpecificcriteriareviewModule,
        SpecificcriteriausageModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        OperationFindFormModule,
        ProcessFindFormModule,
        CustomerFindFormModule,
        PartNumberFindFormModule,
        TipAttributeDirectivesModule,
        SpecificCriteria
    ],
})
class SpecificCriteriaModule { }

export { SpecificCriteriaModule };
