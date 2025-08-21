import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GtTypeUiConfigComponent } from './gtTypeUiConfig.component';
import { LanguageOptionsModule } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.module';
import { GtTypeUiConfigGtMasterIdentificationModule } from "./gtTypeUiConfigGtMasterIdentification/gtTypeUiConfigGtMasterIdentification.module";
import { GtTypeUiConfigGtMasterCalibrationModule } from "./gtTypeUiConfigGtMasterCalibration/gtTypeUiConfigGtMasterCalibration.module";
import { GtTypeUiConfigGtMasterToolStatusModule } from "./gtTypeUiConfigGtMasterMasterToolStatus/gtTypeUiConfigGtMasterMasterToolStatus.module";
import { GtTypeUiConfigGtMasterPropertyRecordModule } from './gtTypeUiConfigGtMasterPropertyRecord/gtTypeUiConfigGtMasterPropertyRecord.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        LanguageOptionsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        GtTypeUiConfigGtMasterCalibrationModule, GtTypeUiConfigGtMasterIdentificationModule,
        GtTypeUiConfigGtMasterToolStatusModule,
        GtTypeUiConfigGtMasterPropertyRecordModule,
        GtTypeUiConfigComponent
    ],
})
class GtTypeUiConfigModule { }

export { GtTypeUiConfigModule };
