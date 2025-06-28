import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { processToDefectRelationListState } from './processToDefectRelationList.state';
import { ProcessToDefectRelationList } from './processToDefectRelationList.component';
import { GenericCodeMaintenanceListModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        processToDefectRelationListState
      ]
    }),
  ],
  declarations: [ProcessToDefectRelationList]
})
class ProcessToDefectRelationListModule { }

export { ProcessToDefectRelationListModule };
