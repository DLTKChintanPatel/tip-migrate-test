import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { ChangeClassificationQueryModule } from './changeClassificationQuery/changeClassificationQuery.module';
import { ChangeClassificationListModule } from './changeClassificationList/changeClassificationList.module';
import { ChangeClassificationFormViewModule } from './changeClassificationFormView/changeClassificationFormView.module';
import { ChangeClassification }  from './changeClassification.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { changeClassificationState } from ...;
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    ChangeClassificationQueryModule,
    ChangeClassificationListModule,
    ChangeClassificationFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ ChangeClassification ],
  
})
class ChangeClassificationModule { }

export { ChangeClassificationModule };
