import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { DmEscalationQueryModule } from './dmEscalationQuery/dmEscalationQuery.module';
import { DmEscalationListModule } from './dmEscalationList/dmEscalationList.module';
import { DmEscalationFormViewModule } from './dmEscalationFormView/dmEscalationFormView.module';
import { DmEscalation }  from './dmEscalation.component';
import { dmEscalationState } from './dmEscalation.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        dmEscalationState
      ]
    }),
    DmEscalationQueryModule,
    DmEscalationListModule,
    DmEscalationFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ DmEscalation ],
  entryComponents: []
})
class DmEscalationModule { }

export { DmEscalationModule };
