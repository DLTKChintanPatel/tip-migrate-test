import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { ChangeClassificationQueryModule } from './changeClassificationQuery/changeClassificationQuery.module';
import { ChangeClassificationListModule } from './changeClassificationList/changeClassificationList.module';
import { ChangeClassificationFormViewModule } from './changeClassificationFormView/changeClassificationFormView.module';
import { ChangeClassification }  from './changeClassification.component';
import { changeClassificationState } from './changeClassification.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        changeClassificationState
      ]
    }),
    ChangeClassificationQueryModule,
    ChangeClassificationListModule,
    ChangeClassificationFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ ChangeClassification ],
  entryComponents: []
})
class ChangeClassificationModule { }

export { ChangeClassificationModule };
