import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { RiPriorityByProjectQueryModule } from './riPriorityByProjectQuery/riPriorityByProjectQuery.module';
import { RiPriorityByProjectListModule } from './riPriorityByProjectList/riPriorityByProjectList.module';
import { RiPriorityByProjectFormViewModule } from './riPriorityByProjectFormView/riPriorityByProjectFormView.module';
import { RiPriorityByProject }  from './riPriorityByProject.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { riPriorityByProjectState } from ...;
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    RiPriorityByProjectQueryModule,
    RiPriorityByProjectListModule,
    RiPriorityByProjectFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ RiPriorityByProject ],
  
})
class RiPriorityByProjectModule { }

export { RiPriorityByProjectModule };
