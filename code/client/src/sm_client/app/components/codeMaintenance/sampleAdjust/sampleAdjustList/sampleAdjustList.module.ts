import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { sampleAdjustListState } from './sampleAdjustList.state';
import { SampleAdjustList } from './sampleAdjustList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        sampleAdjustListState
      ]
    }),
  ],
  declarations: [SampleAdjustList]
})
class SampleAdjustListModule { }

export { SampleAdjustListModule };
