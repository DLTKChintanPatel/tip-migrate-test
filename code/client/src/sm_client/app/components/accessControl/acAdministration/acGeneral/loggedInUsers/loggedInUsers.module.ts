// LINT_TAG E1763550EAFCCA84FE0B92A28E0C98F8FEEF5A71B3E7B267D44C09C0D6906528
'use strict';

import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { LoggedInUsersComponent } from "./loggedInUsers.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { LoggedInUsersChartModule } from "./loggedInUsersChart/loggedInUsersChart.module";
import { LoggedInUsersListModule } from './loggedInUsersList/loggedInUsersList.module';

@NgModule({
    imports:[
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        LoggedInUsersChartModule,
        LoggedInUsersListModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule
    ],
    declarations: [LoggedInUsersComponent],})

class LoggedInUsersModule { }
export {LoggedInUsersModule}