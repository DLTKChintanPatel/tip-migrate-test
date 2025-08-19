import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { CommonCalibrationQueryModule } from "./commonCalibrationQuery/commonCalibrationQuery.module";
import { CommonCalibrationListModule } from "./commonCalibrationList/commonCalibrationList.module";
import { CommonCalibrationDetailModule } from "./commonCalibrationDetail/commonCalibrationDetail.module";
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
// MIGRATION: State files will be converted to Angular Router routes
// import { commonCalibrationState } from ...;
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [CommonCalibrationComponent],
})
export class CommonCalibrationModule {}