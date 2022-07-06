import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { federalSupplyClassificationListState } from './federalSupplyClassificationList.state';
import { FederalSupplyClassificationList } from './federalSupplyClassificationList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        federalSupplyClassificationListState
      ]
    }),
  ],
  declarations: [FederalSupplyClassificationList]
})
class FederalSupplyClassificationListModule { }

export { FederalSupplyClassificationListModule };
