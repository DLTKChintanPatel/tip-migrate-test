import { NgModule } from "@angular/core";
import {SpcParametersModule} from "./spcAdministration/spcModuleSetup/spcParameters/spcParameters.module";
import { SpcPastResultsModule } from "./spcProcess/spcPastResults/spcPastResults.module";
import { statisticalProcessControlState } from "./statisticalProcessControl.state";
import { UIRouterModule } from "@uirouter/angular";
import { StatisticalProcessControlComponent } from "./statisticalProcessControl.component";

@NgModule({
  imports: [
    SpcParametersModule,
    SpcPastResultsModule,
    UIRouterModule.forChild({
      states: [
        statisticalProcessControlState
      ]
  }),
  ],
  declarations: [StatisticalProcessControlComponent],
  entryComponents: []
})
class StatisticalProcessControlModule { }

export { StatisticalProcessControlModule };

