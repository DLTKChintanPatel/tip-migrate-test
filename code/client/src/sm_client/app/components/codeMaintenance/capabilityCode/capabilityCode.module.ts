import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { CapabilityCodeQueryModule } from './capabilityCodeQuery/capabilityCodeQuery.module';
import { CapabilityCodeListModule } from './capabilityCodeList/capabilityCodeList.module';
import { CapabilityCodeFormViewModule } from './capabilityCodeFormView/capabilityCodeFormView.module';
import { CapabilityCode }  from './capabilityCode.component';
import { capabilityCodeState } from './capabilityCode.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        capabilityCodeState
      ]
    }),
    CapabilityCodeQueryModule,
    CapabilityCodeListModule,
    CapabilityCodeFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ CapabilityCode ],
  entryComponents: []
})
class CapabilityCodeModule { }

export { CapabilityCodeModule };
