import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { NcEscalationQueryModule } from './ncEscalationQuery/ncEscalationQuery.module';
import { NcEscalationListModule } from './ncEscalationList/ncEscalationList.module';
import { NcEscalationFormViewModule } from './ncEscalationFormView/ncEscalationFormView.module';
import { NcEscalation }  from './ncEscalation.component';
import { ncEscalationState } from "./ncEscalation.state";
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        ncEscalationState
      ]
    }),
    NcEscalationQueryModule,
    NcEscalationListModule,
    NcEscalationFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ NcEscalation ],
  entryComponents: []
})
class NcEscalationModule { }

export { NcEscalationModule };
