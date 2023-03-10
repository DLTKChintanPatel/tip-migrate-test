import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { traceElementStatusListState } from './traceElementStatusList.state';
import { TraceElementStatusList } from './traceElementStatusList.component';
import { GenericCodeMaintenanceListModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        traceElementStatusListState
      ]
    }),
  ],
  declarations: [TraceElementStatusList]
})
class TraceElementStatusListModule { }

export { TraceElementStatusListModule };
