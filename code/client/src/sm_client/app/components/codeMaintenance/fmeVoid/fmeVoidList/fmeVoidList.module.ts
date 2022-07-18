import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { fmeVoidListState } from './fmeVoidList.state';
import { FmeVoidList } from './fmeVoidList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        fmeVoidListState
      ]
    }),
  ],
  declarations: [FmeVoidList]
})
class FmeVoidListModule { }

export { FmeVoidListModule };
