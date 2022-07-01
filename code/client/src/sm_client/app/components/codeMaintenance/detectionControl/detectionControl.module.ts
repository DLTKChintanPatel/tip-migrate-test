import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { DetectionControlQueryModule } from './detectionControlQuery/detectionControlQuery.module';
import { DetectionControlListModule } from './detectionControlList/detectionControlList.module';
import { DetectionControlFormViewModule } from './detectionControlFormView/detectionControlFormView.module';
import { DetectionControl }  from './detectionControl.component';
import { detectionControlState } from './detectionControl.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        detectionControlState
      ]
    }),
    DetectionControlQueryModule,
    DetectionControlListModule,
    DetectionControlFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ DetectionControl ],
  entryComponents: []
})
class DetectionControlModule { }

export { DetectionControlModule };
