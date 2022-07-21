import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GtEscalationQueryModule } from './gtEscalationQuery/gtEscalationQuery.module';
import { GtEscalationListModule } from './gtEscalationList/gtEscalationList.module';
import { GtEscalationFormViewModule } from './gtEscalationFormView/gtEscalationFormView.module';
import { GtEscalation }  from './gtEscalation.component';
import { gtEscalationState } from "./gtEscalation.state";
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        gtEscalationState
      ]
    }),
    GtEscalationQueryModule,
    GtEscalationListModule,
    GtEscalationFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ GtEscalation ],
  entryComponents: []
})
class GtEscalationModule { }

export { GtEscalationModule };
