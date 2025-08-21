import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { TempEmptyCodeMaintenanceQueryModule } from './tempEmptyCodeMaintenanceQuery/tempEmptyCodeMaintenanceQuery.module';
import { TempEmptyCodeMaintenanceListModule } from './tempEmptyCodeMaintenanceList/tempEmptyCodeMaintenanceList.module';
import { TempEmptyCodeMaintenanceFormViewModule } from './tempEmptyCodeMaintenanceFormView/tempEmptyCodeMaintenanceFormView.module';
import { TempEmptyCodeMaintenance }  from './tempEmptyCodeMaintenance.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { tempEmptyCodeMaintenanceState } from ...;
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
    TempEmptyCodeMaintenanceQueryModule,
    TempEmptyCodeMaintenanceListModule,
    TempEmptyCodeMaintenanceFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule,
  ],
  declarations: [ TempEmptyCodeMaintenance ],
  
})
class TempEmptyCodeMaintenanceModule { }

export { TempEmptyCodeMaintenanceModule };
