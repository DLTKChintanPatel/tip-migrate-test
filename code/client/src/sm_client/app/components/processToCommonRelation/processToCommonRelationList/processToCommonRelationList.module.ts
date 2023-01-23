import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { processToCommonRelationListState } from './processToCommonRelationList.state';
import { ProcessToCommonRelationList } from './processToCommonRelationList.component';
import { GenericCodeMaintenanceListModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        processToCommonRelationListState
      ]
    }),
  ],
  declarations: [ProcessToCommonRelationList]
})
class ProcessToCommonRelationListModule { }

export { ProcessToCommonRelationListModule };
