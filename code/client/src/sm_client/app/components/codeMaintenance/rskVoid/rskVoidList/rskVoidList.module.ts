import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { rskVoidListState } from './rskVoidList.state';
import { RskVoidList } from './rskVoidList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        rskVoidListState
      ]
    }),
  ],
  declarations: [RskVoidList]
})
class RskVoidListModule { }

export { RskVoidListModule };
