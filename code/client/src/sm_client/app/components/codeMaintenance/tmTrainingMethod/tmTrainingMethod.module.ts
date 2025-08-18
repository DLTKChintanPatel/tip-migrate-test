import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { TmTrainingMethodQueryModule } from './tmTrainingMethodQuery/tmTrainingMethodQuery.module';
import { TmTrainingMethodListModule } from './tmTrainingMethodList/tmTrainingMethodList.module';
import { TmTrainingMethodFormViewModule } from './tmTrainingMethodFormView/tmTrainingMethodFormView.module';
import { TmTrainingMethod }  from './tmTrainingMethod.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { tmTrainingMethodState } from ...;
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    TmTrainingMethodQueryModule,
    TmTrainingMethodListModule,
    TmTrainingMethodFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ TmTrainingMethod ],
  
})
class TmTrainingMethodModule { }

export { TmTrainingMethodModule };
