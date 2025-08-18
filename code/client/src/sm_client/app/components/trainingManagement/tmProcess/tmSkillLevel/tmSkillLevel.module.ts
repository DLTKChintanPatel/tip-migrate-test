import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { TmSkillLevelQueryModule } from './tmSkillLevelQuery/tmSkillLevelQuery.module';
import { TmSkillLevelListModule } from './tmSkillLevelList/tmSkillLevelList.module';
import { TmSkillLevel }  from './tmSkillLevel.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { tmSkillLevelState } from ...;
import { GenericCodeMaintenanceModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { FormsModule } from "@angular/forms";
import { TmSkillLevelDetailModule } from "./tmSkillLevelDetail/tmSkillLevelDetail.module";
import { TmSkillLevelTrainingModule } from "./tmSkillLevelTraining/tmSkillLevelTraining.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        TmSkillLevelQueryModule,
    TmSkillLevelListModule,
    TmSkillLevelDetailModule,
    TmSkillLevelTrainingModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ TmSkillLevel ],
  
})
class TmSkillLevelModule { }

export { TmSkillLevelModule };
