import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';

import {SpcParametersModule} from "./spcAdministration/spcModuleSetup/spcParameters/spcParameters.module";
import { SpcPastResultsModule } from "./spcProcess/spcPastResults/spcPastResults.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { StatisticalProcessControlComponent  } from './statisticalProcessControl.component';

@NgModule({
  imports: [
    SpcParametersModule,
    SpcPastResultsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
    ],
  declarations: [StatisticalProcessControlComponent],
  
})
class StatisticalProcessControlModule { }

export { StatisticalProcessControlModule };

