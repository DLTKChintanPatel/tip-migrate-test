import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";

import { RiPriorityByInspectionQueryModule } from './riPriorityByInspectionQuery/riPriorityByInspectionQuery.module';
import { RiPriorityByInspectionListModule } from './riPriorityByInspectionList/riPriorityByInspectionList.module';
import { RiPriorityByInspectionFormViewModule } from './riPriorityByInspectionFormView/riPriorityByInspectionFormView.module';
import { RiPriorityByInspection }  from './riPriorityByInspection.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { riPriorityByInspectionState } from ...;
import { GenericCodeMaintenanceModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    RiPriorityByInspectionQueryModule,
    RiPriorityByInspectionListModule,
    RiPriorityByInspectionFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ RiPriorityByInspection ],
  
})
class RiPriorityByInspectionModule { }

export { RiPriorityByInspectionModule };
