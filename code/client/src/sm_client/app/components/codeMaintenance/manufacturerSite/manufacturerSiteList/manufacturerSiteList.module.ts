import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { manufacturerSiteListState } from './manufacturerSiteList.state';
import { ManufacturerSiteList } from './manufacturerSiteList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        manufacturerSiteListState
      ]
    }),
  ],
  declarations: [ManufacturerSiteList]
})
class ManufacturerSiteListModule { }

export { ManufacturerSiteListModule };
