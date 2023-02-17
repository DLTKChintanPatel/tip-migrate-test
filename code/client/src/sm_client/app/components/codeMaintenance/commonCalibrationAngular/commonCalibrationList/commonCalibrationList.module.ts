import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { commonCalibrationListState } from "./commonCalibrationList.state";
import { CommonCalibrationListComponent } from "./commonCalibrationList.component";
import { GenericCodeMaintenanceListModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [commonCalibrationListState]
    }),
  ],
  declarations: [CommonCalibrationListComponent],
})
export class CommonCalibrationListModule {}
