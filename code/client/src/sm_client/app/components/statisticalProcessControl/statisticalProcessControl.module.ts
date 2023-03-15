import { NgModule } from "@angular/core";
import {SpcParametersModule} from "./spcAdministration/spcModuleSetup/spcParameters/spcParameters.module";
import { SpcPastResultsModule } from "./spcProcess/spcPastResultsAngular/spcPastResults.module";

@NgModule({
  imports: [
    SpcParametersModule,
    SpcPastResultsModule
  ],
  entryComponents: []
})
class StatisticalProcessControlModule { }

export { StatisticalProcessControlModule };

