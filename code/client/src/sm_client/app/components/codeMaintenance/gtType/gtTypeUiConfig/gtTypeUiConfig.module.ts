import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { gtTypeUiConfigState } from './gtTypeUiConfig.state';
import { GtTypeUiConfigComponent } from './gtTypeUiConfig.component';
import { LanguageOptionsModule } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.module';
import { GtTypeUiConfigGtMasterIdentificationModule } from "./gtTypeUiConfigGtMasterIdentification/gtTypeUiConfigGtMasterIdentification.module";
import { GtTypeUiConfigGtMasterCalibrationModule } from "./gtTypeUiConfigGtMasterCalibration/gtTypeUiConfigGtMasterCalibration.module";
import { GtTypeUiConfigGtMasterToolStatusModule } from "./gtTypeUiConfigGtMasterMasterToolStatus/gtTypeUiConfigGtMasterMasterToolStatus.module";
import { GtTypeUiConfigGtMasterPropertyRecordModule } from "./gtTypeUiConfigGtMasterPropertyRecord/gtTypeUiConfigGtMasterPropertyRecord.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    LanguageOptionsModule,
    UIRouterModule.forChild({
      states: [
        gtTypeUiConfigState
      ]
    }),
    GtTypeUiConfigGtMasterCalibrationModule,
    GtTypeUiConfigGtMasterIdentificationModule,
    GtTypeUiConfigGtMasterToolStatusModule,
    GtTypeUiConfigGtMasterPropertyRecordModule
  ],
  declarations: [ GtTypeUiConfigComponent ],
  entryComponents: []
})
class GtTypeUiConfigModule { }

export { GtTypeUiConfigModule };
