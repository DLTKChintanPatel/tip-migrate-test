import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { ChEscalationQueryModule } from './chEscalationQuery/chEscalationQuery.module';
import { ChEscalationListModule } from './chEscalationList/chEscalationList.module';
import { ChEscalationFormViewModule } from './chEscalationFormView/chEscalationFormView.module';
import { ChEscalation }  from './chEscalation.component';
import { chEscalationState } from './chEscalation.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        chEscalationState
      ]
    }),
    ChEscalationQueryModule,
    ChEscalationListModule,
    ChEscalationFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ ChEscalation ],
  entryComponents: []
})
class ChEscalationModule { }

export { ChEscalationModule };
