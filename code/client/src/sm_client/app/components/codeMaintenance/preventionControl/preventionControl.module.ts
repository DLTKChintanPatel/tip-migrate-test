import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { PreventionControlQueryModule } from './preventionControlQuery/preventionControlQuery.module';
import { PreventionControlListModule } from './preventionControlList/preventionControlList.module';
import { PreventionControlFormViewModule } from './preventionControlFormView/preventionControlFormView.module';
import { PreventionControl }  from './preventionControl.component';
import { preventionControlState } from './preventionControl.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        preventionControlState
      ]
    }),
    PreventionControlQueryModule,
    PreventionControlListModule,
    PreventionControlFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ PreventionControl ],
  entryComponents: []
})
class PreventionControlModule { }

export { PreventionControlModule };
