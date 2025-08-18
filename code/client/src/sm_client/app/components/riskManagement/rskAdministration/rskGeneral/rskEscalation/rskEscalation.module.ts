import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";

import { RskEscalationQueryModule } from './rskEscalationQuery/rskEscalationQuery.module';
import { RskEscalationListModule } from './rskEscalationList/rskEscalationList.module';
import { RskEscalationFormViewModule } from './rskEscalationFormView/rskEscalationFormView.module';
import { RskEscalation }  from './rskEscalation.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { rskEscalationState } from ...;
import { GenericCodeMaintenanceModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    RskEscalationQueryModule,
    RskEscalationListModule,
    RskEscalationFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ RskEscalation ],
  
})
class RskEscalationModule { }

export { RskEscalationModule };
