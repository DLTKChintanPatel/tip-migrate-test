import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { mdTaskCodeListState } from './mdTaskCodeList.state';
import { MdTaskCodeList } from './mdTaskCodeList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        mdTaskCodeListState
      ]
    }),
  ],
  declarations: [MdTaskCodeList]
})
class MdTaskCodeListModule { }

export { MdTaskCodeListModule };
