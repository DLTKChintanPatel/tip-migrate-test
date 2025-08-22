import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

import { TmSkillLevelQueryModule } from './tmSkillLevelQuery/tmSkillLevelQuery.module';
import { TmSkillLevelListModule } from './tmSkillLevelList/tmSkillLevelList.module';
import { TmSkillLevel }  from './tmSkillLevel.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { FormsModule } from "@angular/forms";
import { TmSkillLevelDetailModule } from "./tmSkillLevelDetail/tmSkillLevelDetail.module";
import { TmSkillLevelTrainingModule } from "./tmSkillLevelTraining/tmSkillLevelTraining.module";
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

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
        GenericCodeMaintenanceTabsModule,
        TmSkillLevel
    ],
})
export class TmSkillLevelModule {}
