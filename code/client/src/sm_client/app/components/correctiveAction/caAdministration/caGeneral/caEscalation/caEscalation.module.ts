import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CaEscalationQueryModule } from './caEscalationQuery/caEscalationQuery.module';
import { CaEscalationListModule } from './caEscalationList/caEscalationList.module';
import { CaEscalationFormViewModule } from './caEscalationFormView/caEscalationFormView.module';
import { CaEscalation }  from './caEscalation.component';
import { caEscalationState } from "./caEscalation.state";
import { GenericCodeMaintenanceModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        caEscalationState
      ]
    }),
    CaEscalationQueryModule,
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
