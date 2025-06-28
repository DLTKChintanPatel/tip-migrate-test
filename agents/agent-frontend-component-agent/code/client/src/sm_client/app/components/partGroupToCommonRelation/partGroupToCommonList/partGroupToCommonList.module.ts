import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { partGroupToCommonListState } from './partGroupToCommonList.state';
import { PartGroupToCommonList } from './partGroupToCommonList.component';
import { GenericCodeMaintenanceListModule } from "./../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
    imports: [
      GenericCodeMaintenanceListModule,
      UIRouterModule.forChild({
        states: [
            partGroupToCommonListState
        ]
      }),
    ],
    declarations: [PartGroupToCommonList]
  })

  class PartGroupToCommonListModule { }

  export { PartGroupToCommonListModule };
