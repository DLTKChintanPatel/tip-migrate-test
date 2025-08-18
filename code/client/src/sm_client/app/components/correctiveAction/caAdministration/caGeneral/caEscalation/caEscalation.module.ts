import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { CaEscalationQueryModule } from './caEscalationQuery/caEscalationQuery.module';
import { CaEscalationListModule } from './caEscalationList/caEscalationList.module';
import { CaEscalationFormViewModule } from './caEscalationFormView/caEscalationFormView.module';
import { CaEscalation }  from './caEscalation.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { caEscalationState } from ...;
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    CaEscalationQueryModule,
    CaEscalationListModule,
    CaEscalationFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ CaEscalation ],
  
})
class CaEscalationModule { }

export { CaEscalationModule };
