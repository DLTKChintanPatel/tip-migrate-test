import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { LocationCodeQueryModule } from './locationCodeQuery/locationCodeQuery.module';
import { LocationCodeListModule } from './locationCodeList/locationCodeList.module';
import { LocationCodeFormViewModule } from './locationCodeFormView/locationCodeFormView.module';
import { LocationCode }  from './locationCode.component';
import { locationCodeState } from './locationCode.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { LocationCodeBinLocationModule } from "./locationCodeBinLocation/locationCodeBinLocation.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        locationCodeState
      ]
    }),
    LocationCodeQueryModule,
    LocationCodeListModule,
    LocationCodeFormViewModule,
    LocationCodeBinLocationModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ LocationCode ],
  entryComponents: []
})
class LocationCodeModule { }

export { LocationCodeModule };
