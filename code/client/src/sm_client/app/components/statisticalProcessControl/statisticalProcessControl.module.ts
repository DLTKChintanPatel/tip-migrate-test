import { NgModule } from "@angular/core";
import {SpcParametersModule} from "./spcAdministration/spcModuleSetup/spcParameters/spcParameters.module";

@NgModule({
  imports: [
    SpcParametersModule,
  ],
  entryComponents: []
})
class StatisticalProcessControlModule { }

export { StatisticalProcessControlModule };
