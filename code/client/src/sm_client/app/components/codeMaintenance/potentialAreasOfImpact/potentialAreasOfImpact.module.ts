import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { PotentialAreasOfImpactQueryModule } from './potentialAreasOfImpactQuery/potentialAreasOfImpactQuery.module';
import { PotentialAreasOfImpactListModule } from './potentialAreasOfImpactList/potentialAreasOfImpactList.module';
import { PotentialAreasOfImpactFormViewModule } from './potentialAreasOfImpactFormView/potentialAreasOfImpactFormView.module';
import { PotentialAreasOfImpact }  from './potentialAreasOfImpact.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { potentialAreasOfImpactState } from ...;
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        PotentialAreasOfImpactQueryModule,PotentialAreasOfImpactListModule,
    PotentialAreasOfImpactFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ PotentialAreasOfImpact ],
  
})
class PotentialAreasOfImpactModule { }

export { PotentialAreasOfImpactModule };
