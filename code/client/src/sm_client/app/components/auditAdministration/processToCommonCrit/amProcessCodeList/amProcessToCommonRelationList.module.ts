import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { amProcessToCommonRelationListState } from './amProcessToCommonRelationList.state';
import { ProcessToCommonRelationList } from './amProcessToCommonRelationList.component';
import {GenericCodeMaintenanceListModule} from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        amProcessToCommonRelationListState
      ]
    }),
  ],
  declarations: [ProcessToCommonRelationList]
})
class AmProcessToCommonRelationListModule { }

export { AmProcessToCommonRelationListModule };
