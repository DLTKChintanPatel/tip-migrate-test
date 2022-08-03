import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { locationCodeListState } from './locationCodeList.state';
import { LocationCodeList } from './locationCodeList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        locationCodeListState
      ]
    }),
  ],
  declarations: [LocationCodeList]
})
class LocationCodeListModule { }

export { LocationCodeListModule };
