import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { ncVoidListState } from './ncVoidList.state';
import { NcVoidList } from './ncVoidList.component';
import { GenericCodeMaintenanceListModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        ncVoidListState
      ]
    }),
  ],
  declarations: [NcVoidList]
})
class NcVoidListModule { }

export { NcVoidListModule };
