import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { AmEscalationQueryModule } from './amEscalationQuery/amEscalationQuery.module';
import { AmEscalationListModule } from './amEscalationList/amEscalationList.module';
import { AmEscalationFormViewModule } from './amEscalationFormView/amEscalationFormView.module';
import { AmEscalation }  from './amEscalation.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { amEscalationState } from ...;
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    AmEscalationListModule,
    AmEscalationFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ AmEscalation ],
  
})
class AmEscalationModule { }

export { AmEscalationModule };
