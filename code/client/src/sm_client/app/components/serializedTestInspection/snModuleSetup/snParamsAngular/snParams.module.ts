import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { SnParams }  from './snParams.component';
import { snParamsState } from './snParams.state';
import { SnParamsValidationModule } from "./snParamsValidation/snParamsValidation.module";
import { SnParamsTraceableConfigModule } from "./snParamsTraceableConfig/snParamsTraceableConfig.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        snParamsState
      ]
    }),
    SnParamsValidationModule,
    SnParamsTraceableConfigModule,
    // SnParamsListModule,
    // SnParamsIntegrationModule,
    // SnParamsHistoryModule,
    // SnParamsEscalationModule,
    // SnParamsCommentsModule,
    // SnParamsActivationModule,
    // SnParamsCalibrationModule,
    // SnParamsUiConfigModule,
  ],
  declarations: [ SnParams ],
  entryComponents: []
})
class SnParamsModule { }

export { SnParamsModule };
