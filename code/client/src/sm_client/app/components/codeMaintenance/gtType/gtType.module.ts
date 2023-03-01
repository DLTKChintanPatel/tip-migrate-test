import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { GtType }  from './gtType.component';
import { gtTypeState } from './gtType.state';
import { GtTypeActivationModule } from "./gtTypeActivation/gtTypeActivation.module";
import { GtTypeCommentsModule } from "./gtTypeComments/gtTypeComments.module";
import { GtTypeEscalationModule } from "./gtTypeEscalation/gtTypeEscalation.module";
import { GtTypeHistoryModule } from "./gtTypeHistory/gtTypeHistory.module";
import { GtTypeIntegrationModule } from "./gtTypeIntegration/gtTypeIntegration.module";
import { GtTypeListModule } from "./gtTypeList/gtTypeList.module";
import { GtTypeValidationModule } from "./gtTypeValidation/gtTypeValidation.module";
import { GtTypeUiConfigModule } from "./gtTypeUiConfig/gtTypeUiConfig.module";
import { GtTypeCalibrationModule } from "./gtTypeCalibration/gtTypeCalibration.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        gtTypeState
      ]
    }),
    GtTypeValidationModule,
    GtTypeListModule,
    GtTypeIntegrationModule,
    GtTypeHistoryModule,
    GtTypeEscalationModule,
    GtTypeCommentsModule,
    GtTypeActivationModule,
    GtTypeCalibrationModule,
    // GtTypeUiConfigModule,
  ],
  declarations: [ GtType ],
  entryComponents: []
})
class GtTypeModule { }

export { GtTypeModule };
