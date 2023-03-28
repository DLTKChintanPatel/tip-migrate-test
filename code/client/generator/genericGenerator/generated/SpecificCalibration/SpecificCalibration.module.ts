import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { SpecificCalibrationState } from './SpecificCalibration.state';
import { SpecificCalibration } from "./SpecificCalibration.component";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                SpecificCalibrationState
            ]
        }),
        GenericCodeMaintenanceTabsModule,
    ],
    declarations: [ SpecificCalibration ]
})

export class SpecificCalibrationModule {};