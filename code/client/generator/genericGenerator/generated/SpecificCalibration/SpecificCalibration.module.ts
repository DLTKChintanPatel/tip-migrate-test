import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
// MIGRATION: State files will be converted to Angular Router routes
// import { SpecificCalibrationState } from './SpecificCalibration.state';
import { SpecificCalibration } from "./SpecificCalibration.component";


@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        GenericCodeMaintenanceTabsModule,
    ],
    declarations: [ SpecificCalibration ]
})

export class SpecificCalibrationModule {};