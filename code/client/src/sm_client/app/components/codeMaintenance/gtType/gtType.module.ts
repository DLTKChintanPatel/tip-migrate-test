import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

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
import { GtTypeCommentsModule } from "./gtTypeComments/gtTypeComments.module";
import { GtTypeEscalationModule } from "./gtTypeEscalation/gtTypeEscalation.module";
import { GtTypeHistoryModule } from "./gtTypeHistory/gtTypeHistory.module";
import { GtTypeIntegrationModule } from "./gtTypeIntegration/gtTypeIntegration.module";
import { GtTypeListModule } from "./gtTypeList/gtTypeList.module";
import { GtTypeValidationModule } from "./gtTypeValidation/gtTypeValidation.module";
import { GtTypeCalibrationModule } from "./gtTypeCalibration/gtTypeCalibration.module";
import { GtTypeUiConfigModule } from "./gtTypeUiConfig/gtTypeUiConfig.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        GtTypeValidationModule,
        GtTypeListModule,
        GtTypeIntegrationModule,
        GtTypeHistoryModule,
        GtTypeEscalationModule,
        GtTypeCommentsModule,
        GtTypeActivationModule,
        GtTypeCalibrationModule,
        GtTypeUiConfigModule,
        GtType
    ],
    exports: [GtType]
})
class GtTypeModule { }

export { GtTypeModule };
