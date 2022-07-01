import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { preventionControlListState } from './preventionControlList.state';
import { PreventionControlList } from './preventionControlList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        preventionControlListState
      ]
    }),
  ],
  declarations: [PreventionControlList]
})
class PreventionControlListModule { }

export { PreventionControlListModule };
