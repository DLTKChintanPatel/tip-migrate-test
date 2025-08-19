import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { ViewDpmResultsQueryModule } from './viewDpmResultsQuery/viewDpmResultsQuery.module';
import { ViewDpmResultsListModule } from './viewDpmResultsList/viewDpmResultsList.module';
import { ViewDpmResultsFormViewModule } from './viewDpmResultsFormView/viewDpmResultsFormView.module';
import { ViewDpmResults }  from './viewDpmResults.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { viewDpmResultsState } from ...;
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { ViewDpmResultsIpRecordModule } from "./viewDpmResultsIpRecord/viewDpmResultsIpRecord.module";
@NgModule({
  imports: [
    CommonModule,
    ViewDpmResultsQueryModule,
    ViewDpmResultsListModule,
    ViewDpmResultsFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule,
    ViewDpmResultsIpRecordModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [ ViewDpmResults ],
  
})
class ViewDpmResultsModule { }

export { ViewDpmResultsModule };
