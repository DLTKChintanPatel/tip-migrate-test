import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { GtEscalationQueryModule } from './gtEscalationQuery/gtEscalationQuery.module';
import { GtEscalationListModule } from './gtEscalationList/gtEscalationList.module';
import { GtEscalationFormViewModule } from './gtEscalationFormView/gtEscalationFormView.module';
import { GtEscalation }  from './gtEscalation.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { gtEscalationState } from ...;
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    GtEscalationQueryModule,
    GtEscalationListModule,
    GtEscalationFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ GtEscalation ],
  
})
class GtEscalationModule { }

export { GtEscalationModule };
