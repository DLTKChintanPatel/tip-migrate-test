import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { RskEscalationQueryModule } from './rskEscalationQuery/rskEscalationQuery.module';
import { RskEscalationListModule } from './rskEscalationList/rskEscalationList.module';
import { RskEscalationFormViewModule } from './rskEscalationFormView/rskEscalationFormView.module';
import { RskEscalation }  from './rskEscalation.component';
import { rskEscalationState } from './rskEscalation.state';
import { GenericCodeMaintenanceModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        rskEscalationState
      ]
    }),
    RskEscalationQueryModule,
    RskEscalationListModule,
    RskEscalationFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ RskEscalation ],
  entryComponents: []
})
class RskEscalationModule { }

export { RskEscalationModule };
