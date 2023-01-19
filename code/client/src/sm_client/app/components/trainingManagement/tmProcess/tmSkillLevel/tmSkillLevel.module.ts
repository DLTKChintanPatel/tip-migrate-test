import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { TmSkillLevelQueryModule } from './tmSkillLevelQuery/tmSkillLevelQuery.module';
import { TmSkillLevelListModule } from './tmSkillLevelList/tmSkillLevelList.module';
import { TmSkillLevel }  from './tmSkillLevel.component';
import { tmSkillLevelState } from './tmSkillLevel.state';
import { GenericCodeMaintenanceModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        tmSkillLevelState
      ]
    }),
    TmSkillLevelQueryModule,
    TmSkillLevelListModule,
    //TODO: Chinmoy: import modules 
    // TmSkillLevelDetail,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ TmSkillLevel ],
  entryComponents: []
})
class TmSkillLevelModule { }

export { TmSkillLevelModule };
