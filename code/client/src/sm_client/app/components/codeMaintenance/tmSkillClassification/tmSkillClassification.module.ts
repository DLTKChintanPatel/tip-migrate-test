import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { TmSkillClassificationQueryModule } from './tmSkillClassificationQuery/tmSkillClassificationQuery.module';
import { TmSkillClassificationListModule } from './tmSkillClassificationList/tmSkillClassificationList.module';
import { TmSkillClassificationFormViewModule } from './tmSkillClassificationFormView/tmSkillClassificationFormView.module';
import { TmSkillClassification }  from './tmSkillClassification.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { tmSkillClassificationState } from ...;
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        TmSkillClassificationQueryModule,TmSkillClassificationListModule,
    TmSkillClassificationFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ TmSkillClassification ],
  
})
class TmSkillClassificationModule { }

export { TmSkillClassificationModule };
