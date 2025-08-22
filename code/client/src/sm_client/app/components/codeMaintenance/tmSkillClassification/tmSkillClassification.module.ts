import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";

import { TmSkillClassificationQueryModule } from './tmSkillClassificationQuery/tmSkillClassificationQuery.module';
import { TmSkillClassificationListModule } from './tmSkillClassificationList/tmSkillClassificationList.module';
import { TmSkillClassificationFormViewModule } from './tmSkillClassificationFormView/tmSkillClassificationFormView.module';
import { TmSkillClassification }  from './tmSkillClassification.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from '../genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        TmSkillClassificationQueryModule, TmSkillClassificationListModule,
        TmSkillClassificationFormViewModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        TmSkillClassification
    ],
})
class TmSkillClassificationModule { }

export { TmSkillClassificationModule };
