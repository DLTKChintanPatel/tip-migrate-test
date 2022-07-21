import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { AmEscalationQueryModule } from './amEscalationQuery/amEscalationQuery.module';
import { AmEscalationListModule } from './amEscalationList/amEscalationList.module';
import { AmEscalationFormViewModule } from './amEscalationFormView/amEscalationFormView.module';
import { AmEscalation }  from './amEscalation.component';
import { amEscalationState } from './amEscalation.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        amEscalationState
      ]
    }),
    AmEscalationListModule,
    AmEscalationFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ AmEscalation ],
  entryComponents: []
})
class AmEscalationModule { }

export { AmEscalationModule };
