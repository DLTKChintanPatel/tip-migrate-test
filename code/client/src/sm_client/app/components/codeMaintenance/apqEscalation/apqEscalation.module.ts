import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { ApqEscalationQueryModule } from './apqEscalationQuery/apqEscalationQuery.module';
import { ApqEscalationListModule } from './apqEscalationList/apqEscalationList.module';
import { ApqEscalationFormViewModule } from './apqEscalationFormView/apqEscalationFormView.module';
import { ApqEscalation }  from './apqEscalation.component';
import { apqEscalationState } from './apqEscalation.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        apqEscalationState
      ]
    }),
    ApqEscalationQueryModule,
    ApqEscalationListModule,
    ApqEscalationFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ ApqEscalation ],
  entryComponents: []
})
class ApqEscalationModule { }

export { ApqEscalationModule };
