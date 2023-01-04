import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { amPassFailCodeListState } from './amPassFailCodeList.state';
import { AmPassFailCodeList } from './amPassFailCodeList.component';
import { GenericCodeMaintenanceListModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        amPassFailCodeListState
      ]
    }),
  ],
  declarations: [AmPassFailCodeList]
})
class AmPassFailCodeListModule { }

export { AmPassFailCodeListModule };
