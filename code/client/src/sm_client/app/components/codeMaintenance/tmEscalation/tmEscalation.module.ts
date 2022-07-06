import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { TmEscalationQueryModule } from './tmEscalationQuery/tmEscalationQuery.module';
import { TmEscalationListModule } from './tmEscalationList/tmEscalationList.module';
import { TmEscalationFormViewModule } from './tmEscalationFormView/tmEscalationFormView.module';
import { TmEscalation }  from './tmEscalation.component';
import { tmEscalationState } from './tmEscalation.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        tmEscalationState
      ]
    }),
    TmEscalationQueryModule,
    TmEscalationListModule,
    TmEscalationFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ TmEscalation ],
  entryComponents: []
})
class TmEscalationModule { }

export { TmEscalationModule };
