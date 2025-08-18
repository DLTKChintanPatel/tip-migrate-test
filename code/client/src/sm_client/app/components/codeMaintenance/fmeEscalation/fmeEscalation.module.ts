import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { FmeEscalationQueryModule } from './fmeEscalationQuery/fmeEscalationQuery.module';
import { FmeEscalationListModule } from './fmeEscalationList/fmeEscalationList.module';
import { FmeEscalationFormViewModule } from './fmeEscalationFormView/fmeEscalationFormView.module';
import { FmeEscalation }  from './fmeEscalation.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { fmeEscalationState } from ...;
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        GenericCodeMaintenanceModule,FmeEscalationQueryModule,
    FmeEscalationListModule,
    FmeEscalationFormViewModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ FmeEscalation ],
  
})
class FmeEscalationModule { }

export { FmeEscalationModule };
