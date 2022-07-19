import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { FmeEscalationQueryModule } from './fmeEscalationQuery/fmeEscalationQuery.module';
import { FmeEscalationListModule } from './fmeEscalationList/fmeEscalationList.module';
import { FmeEscalationFormViewModule } from './fmeEscalationFormView/fmeEscalationFormView.module';
import { FmeEscalation }  from './fmeEscalation.component';
import { fmeEscalationState } from './fmeEscalation.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        fmeEscalationState
      ]
    }),
    GenericCodeMaintenanceModule,
    FmeEscalationQueryModule,
    FmeEscalationListModule,
    FmeEscalationFormViewModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ FmeEscalation ],
  entryComponents: []
})
class FmeEscalationModule { }

export { FmeEscalationModule };
