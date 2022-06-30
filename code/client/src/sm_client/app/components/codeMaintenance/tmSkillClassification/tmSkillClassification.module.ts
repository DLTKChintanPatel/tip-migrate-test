import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { TmSkillClassificationQueryModule } from './tmSkillClassificationQuery/tmSkillClassificationQuery.module';
import { TmSkillClassificationListModule } from './tmSkillClassificationList/tmSkillClassificationList.module';
import { TmSkillClassificationFormViewModule } from './tmSkillClassificationFormView/tmSkillClassificationFormView.module';
import { TmSkillClassification }  from './tmSkillClassification.component';
import { tmSkillClassificationState } from './tmSkillClassification.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        tmSkillClassificationState
      ]
    }),
    TmSkillClassificationQueryModule,
    TmSkillClassificationListModule,
    TmSkillClassificationFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ TmSkillClassification ],
  entryComponents: []
})
class TmSkillClassificationModule { }

export { TmSkillClassificationModule };
