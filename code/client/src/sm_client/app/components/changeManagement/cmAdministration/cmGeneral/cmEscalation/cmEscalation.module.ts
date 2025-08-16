import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CmEscalationQueryModule } from './cmEscalationQuery/cmEscalationQuery.module';
import { CmEscalationListModule } from './cmEscalationList/cmEscalationList.module';
import { CmEscalationFormViewModule } from './cmEscalationFormView/cmEscalationFormView.module';
import { CmEscalation }  from './cmEscalation.component';
import { cmEscalationState } from "./cmEscalation.state";
import { GenericCodeMaintenanceModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        cmEscalationState
      ]
    }),
    CmEscalationQueryModule,
    CmEscalationListModule,
    CmEscalationFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ CmEscalation ],
  
})
class CmEscalationModule { }

export { CmEscalationModule };
