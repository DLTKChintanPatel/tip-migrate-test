import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { InspectionLevelListModule } from './inspectionLevelList/inspectionLevelList.module';
import { InspectionLevelFormViewModule } from './inspectionLevelFormView/inspectionLevelFormView.module';
import { InspectionLevel }  from './inspectionLevel.component';
import { inspectionLevelState } from './inspectionLevel.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        inspectionLevelState
      ]
    }),
    InspectionLevelListModule,
    InspectionLevelFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ InspectionLevel ],
  entryComponents: []
})
class InspectionLevelModule { }

export { InspectionLevelModule };
