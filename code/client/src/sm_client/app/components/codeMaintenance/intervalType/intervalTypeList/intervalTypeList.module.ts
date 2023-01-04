import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { intervalTypeListState } from './intervalTypeList.state';
import { IntervalTypeList } from './intervalTypeList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        intervalTypeListState
      ]
    }),
  ],
  declarations: [IntervalTypeList]
})
class IntervalTypeListModule { }

export { IntervalTypeListModule };
