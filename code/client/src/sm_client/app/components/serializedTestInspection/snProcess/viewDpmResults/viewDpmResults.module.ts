import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { ViewDpmResultsQueryModule } from './viewDpmResultsQuery/viewDpmResultsQuery.module';
import { ViewDpmResultsListModule } from './viewDpmResultsList/viewDpmResultsList.module';
import { ViewDpmResultsFormViewModule } from './viewDpmResultsFormView/viewDpmResultsFormView.module';
import { ViewDpmResults }  from './viewDpmResults.component';
import { viewDpmResultsState } from './viewDpmResults.state';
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
    UIRouterModule.forChild({
      states: [
        viewDpmResultsState
      ]
    }),
  ],
  declarations: [ ViewDpmResults ],
  entryComponents: []
})
class ViewDpmResultsModule { }

export { ViewDpmResultsModule };
