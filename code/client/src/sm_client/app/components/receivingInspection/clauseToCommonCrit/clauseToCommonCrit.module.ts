import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { ClauseToCommonCritQueryModule } from './clauseToCommonCritQuery/clauseToCommonCritQuery.module';
import { RiClauseIdListModule } from './riClauseIdList/riClauseIdList.module';
import { ClauseToCommonCrit }  from './clauseToCommonCrit.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
// import { RiClauseToCommonCritModule } from './clauseToCommonCrit.component'; // MIGRATION: Module not exported, using ClauseToCommonCrit instead

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        ClauseToCommonCritQueryModule,
        RiClauseIdListModule,
        // RiClauseToCommonCritModule, // MIGRATION: Module not exported
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        ClauseToCommonCrit
    ],
})
class ClauseToCommonCritModule { }

export { ClauseToCommonCritModule };
