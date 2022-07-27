import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { sampleMethodListState } from './sampleMethodList.state';
import { SampleMethodList } from './sampleMethodList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        sampleMethodListState
      ]
    }),
  ],
  declarations: [SampleMethodList]
})
class SampleMethodListModule { }

export { SampleMethodListModule };
