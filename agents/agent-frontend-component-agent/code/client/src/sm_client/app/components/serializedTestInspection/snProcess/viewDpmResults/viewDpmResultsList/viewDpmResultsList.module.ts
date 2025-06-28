import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { viewDpmResultsListState } from './viewDpmResultsList.state';
import { ViewDpmResultsList } from './viewDpmResultsList.component';
import { GenericCodeMaintenanceListModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        viewDpmResultsListState
      ]
    }),
  ],
  declarations: [ViewDpmResultsList]
})
class ViewDpmResultsListModule { }

export { ViewDpmResultsListModule };
