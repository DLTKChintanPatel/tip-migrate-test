import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { federalSupplyCodeListState } from './federalSupplyCodeList.state';
import { FederalSupplyCodeList } from './federalSupplyCodeList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        federalSupplyCodeListState
      ]
    }),
  ],
  declarations: [FederalSupplyCodeList]
})
class FederalSupplyCodeListModule { }

export { FederalSupplyCodeListModule };
