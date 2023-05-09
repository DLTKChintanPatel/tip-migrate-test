import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { CommonCalibrationQueryModule } from "./commonCalibrationQuery/commonCalibrationQuery.module";
import { CommonCalibrationListModule } from "./commonCalibrationList/commonCalibrationList.module";
import { CommonCalibrationDetailModule } from "./commonCalibrationDetail/commonCalibrationDetail.module";
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { commonCalibrationState } from "./commonCalibration.state";
import { CommonCalibrationComponent } from "./commonCalibration.component";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        CommonCalibrationQueryModule,
        CommonCalibrationListModule,
        CommonCalibrationDetailModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        UIRouterModule.forChild({
          states: [commonCalibrationState]
        }),
    ],
    declarations: [CommonCalibrationComponent],
})
export class CommonCalibrationModule {}