import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { detectionControlListState } from './detectionControlList.state';
import { DetectionControlList } from './detectionControlList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        detectionControlListState
      ]
    }),
  ],
  declarations: [DetectionControlList]
})
class DetectionControlListModule { }

export { DetectionControlListModule };
