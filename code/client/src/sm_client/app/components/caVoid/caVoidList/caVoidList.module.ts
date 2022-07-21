import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { caVoidListState } from './caVoidList.state';
import { CaVoidList } from './caVoidList.component';
import { GenericCodeMaintenanceListModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        caVoidListState
      ]
    }),
  ],
  declarations: [CaVoidList]
})
class CaVoidListModule { }

export { CaVoidListModule };
