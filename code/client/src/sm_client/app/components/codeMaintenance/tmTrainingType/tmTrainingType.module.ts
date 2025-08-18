import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { TmTrainingTypeQueryModule } from './tmTrainingTypeQuery/tmTrainingTypeQuery.module';
import { TmTrainingTypeListModule } from './tmTrainingTypeList/tmTrainingTypeList.module';
import { TmTrainingTypeFormViewModule } from './tmTrainingTypeFormView/tmTrainingTypeFormView.module';
import { TmTrainingType }  from './tmTrainingType.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { tmTrainingTypeState } from ...;
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        TmTrainingTypeQueryModule,TmTrainingTypeListModule,
    TmTrainingTypeFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ TmTrainingType ],
  
})
class TmTrainingTypeModule { }

export { TmTrainingTypeModule };
