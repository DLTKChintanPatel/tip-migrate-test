import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { potentialAreasOfImpactListState } from './potentialAreasOfImpactList.state';
import { PotentialAreasOfImpactList } from './potentialAreasOfImpactList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        potentialAreasOfImpactListState
      ]
    }),
  ],
  declarations: [PotentialAreasOfImpactList]
})
class PotentialAreasOfImpactListModule { }

export { PotentialAreasOfImpactListModule };
