import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { defectLocationToDefectRelationListState } from './defectLocationToDefectRelationList.state';
import { DefectLocationToDefectRelationList } from './defectLocationToDefectRelationList.component';
import { GenericCodeMaintenanceListModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        defectLocationToDefectRelationListState
      ]
    }),
  ],
  declarations: [DefectLocationToDefectRelationList]
})
class DefectLocationToDefectRelationListModule { }

export { DefectLocationToDefectRelationListModule };
