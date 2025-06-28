import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { inspectionLevelToLotQtyState } from './inspectionLevelToLotQty.state';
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
        UIRouterModule.forChild({
            states: [
                inspectionLevelToLotQtyState
            ]
        }),
    ],
    declarations: [ InspectionLevelToLotQty ]
})

export class InspectionLevelToLotQtyModule {};