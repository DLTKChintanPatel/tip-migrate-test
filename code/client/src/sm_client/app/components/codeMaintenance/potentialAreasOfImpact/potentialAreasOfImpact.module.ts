import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { PotentialAreasOfImpactQueryModule } from './potentialAreasOfImpactQuery/potentialAreasOfImpactQuery.module';
import { PotentialAreasOfImpactListModule } from './potentialAreasOfImpactList/potentialAreasOfImpactList.module';
import { PotentialAreasOfImpactFormViewModule } from './potentialAreasOfImpactFormView/potentialAreasOfImpactFormView.module';
import { PotentialAreasOfImpact }  from './potentialAreasOfImpact.component';
import { potentialAreasOfImpactState } from './potentialAreasOfImpact.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        potentialAreasOfImpactState
      ]
    }),
    PotentialAreasOfImpactQueryModule,
    PotentialAreasOfImpactListModule,
    PotentialAreasOfImpactFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ PotentialAreasOfImpact ],
  entryComponents: []
})
class PotentialAreasOfImpactModule { }

export { PotentialAreasOfImpactModule };
