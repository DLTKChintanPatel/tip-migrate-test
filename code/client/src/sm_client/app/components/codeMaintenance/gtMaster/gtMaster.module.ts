import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GtMasterComponent } from "./gtMaster.component";
import { gtMasterState } from "./gtMaster.state";
import { GtMasterGridViewModule } from "./gtMasterGridview/gtMasterGridview.module";
import { GtMasterIdentificationModule } from "./gtMasterIdentification/gtMasterIdentification.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { GtMasterPropertyRecordModule } from "./gtMasterPropertyRecord/gtMasterPropertyRecord.module";
import { GtMasterStockRoomLocationModule } from "./gtMasterStockRoomLocation/gtMasterStockRoomLocation.module";
import { GtMasterTestStationModule } from "./gtMasterTestStation/gtMasterTestStation.module";
import { GtMasterStandardToolNumberRelationModule } from "./gtMasterStandardToolNumberRelation/gtMasterStandardToolNumberRelation.module";
import { GtMasterCalibrationModule } from "./gtMasterCalibration/gtMasterCalibration.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [gtMasterState]
        }),
        TipInfoDrilldownModule,
        GtMasterGridViewModule,
        GtMasterIdentificationModule,
        GtMasterPropertyRecordModule,
        GtMasterStockRoomLocationModule,
        GtMasterStandardToolNumberRelationModule,
        GtMasterTestStationModule,
        GtMasterCalibrationModule,
    ],
    declarations: [GtMasterComponent],
})

class GtMasterModule {};
export { GtMasterModule };
