import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { ApqEscalationQueryModule } from './apqEscalationQuery/apqEscalationQuery.module';
import { ApqEscalationListModule } from './apqEscalationList/apqEscalationList.module';
import { ApqEscalationFormViewModule } from './apqEscalationFormView/apqEscalationFormView.module';
import { ApqEscalation }  from './apqEscalation.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { apqEscalationState } from ...;
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        ApqEscalationQueryModule,ApqEscalationListModule,
    ApqEscalationFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ ApqEscalation ],
  
})
class ApqEscalationModule { }

export { ApqEscalationModule };
