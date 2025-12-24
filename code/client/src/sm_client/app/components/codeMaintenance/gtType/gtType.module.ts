import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { GtType }  from './gtType.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GtTypeActivationModule } from "./gtTypeActivation/gtTypeActivation.module";
import { GttypecommentsModule } from "./gtTypeComments/gtTypeComments.module";
import { GttypeescalationModule } from "./gtTypeEscalation/gtTypeEscalation.module";
import { GtTypeHistoryModule } from "./gtTypeHistory/gtTypeHistory.module";
import { GttypeintegrationModule } from "./gtTypeIntegration/gtTypeIntegration.module";
import { GttypelistModule } from "./gtTypeList/gtTypeList.module";
import { GttypevalidationModule } from "./gtTypeValidation/gtTypeValidation.module";
import { GttypecalibrationModule } from "./gtTypeCalibration/gtTypeCalibration.module";
import { GtTypeUiConfigModule } from "./gtTypeUiConfig/gtTypeUiConfig.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        GttypevalidationModule,
        GttypelistModule,
        GttypeintegrationModule,
        GtTypeHistoryModule,
        GttypeescalationModule,
        GttypecommentsModule,
        GtTypeActivationModule,
        GttypecalibrationModule,
        GtTypeUiConfigModule,
        GtType
    ],
    exports: [GtType]
})
class GtTypeModule { }

export { GtTypeModule };
