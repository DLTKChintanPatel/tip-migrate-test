import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { riSkipLotGeneralListState } from './riSkipLotGeneralList.state';
import { RiSkipLotGeneralList } from './riSkipLotGeneralList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        riSkipLotGeneralListState
      ]
    }),
  ],
  declarations: [RiSkipLotGeneralList]
})
class RiSkipLotGeneralListModule { }

export { RiSkipLotGeneralListModule };
