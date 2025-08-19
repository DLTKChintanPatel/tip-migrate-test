import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
// MIGRATION: State files will be converted to Angular Router routes
// import { inspectionLevelToLotQtyState } from ...;
import { InspectionLevelToLotQty } from "./inspectionLevelToLotQty.component";
import { InspectionLevelListModule } from "./inspectionLevelList/inspectionLevelList.module";
import { InspectionlevellotqtyrelModule } from "./inspectionlevellotqtyrel/inspectionlevellotqtyrel.module";
import { FormsModule } from "@angular/forms";


@NgModule({
    imports: [
        CommonModule,
        GenericCodeMaintenanceTabsModule,
        InspectionLevelListModule,
        InspectionlevellotqtyrelModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ InspectionLevelToLotQty ]
})

