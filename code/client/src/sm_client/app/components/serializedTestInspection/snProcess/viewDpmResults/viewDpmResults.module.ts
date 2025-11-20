import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed

import { RouterModule } from "@angular/router";
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { ViewDpmResultsFormViewModule } from './viewDpmResultsFormView/viewDpmResultsFormView.module';
import { ViewdpmresultsqueryModule as ViewDpmResultsQueryModule } from './viewDpmResultsQuery/viewDpmResultsQuery.module';
import { ViewDpmResults }  from './viewDpmResults.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
// import { ViewDpmResultsIpRecordModule } from './viewDpmResults.component';

@NgModule({
    imports: [
        CommonModule,
        ViewDpmResultsQueryModule,
        ViewDpmResultsFormViewModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        // ViewDpmResultsIpRecordModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    children: []
  }
]),
        // MIGRATION: ViewDpmResults is now standalone and loaded via routes
        // ViewDpmResults removed from imports
    ],
})
class ViewDpmResultsModule { }

export { ViewDpmResultsModule };
