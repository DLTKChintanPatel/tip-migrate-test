// LINT_TAG E1763550EAFCCA84FE0B92A28E0C98F8FEEF5A71B3E7B267D44C09C0D6906528
'use strict';

import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { LoggedInUsers } from "./loggedInUsers.component";
import { loggedInUsersState } from "./loggedInUsers.state";
import { LoggedInUsersChartModule } from "./loggedInUsersChart/loggedInUsersChart.module";
import { LoggedInUsersListModule } from "./loggedInUsersList/loggedInUsersList.module";

@NgModule({
    imports:[
        CommonModule,
        UIRouterModule.forChild({
            states:[
                loggedInUsersState
            ]
        }),
        LoggedInUsersChartModule,
        LoggedInUsersListModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule
    ],
    declarations: [LoggedInUsers],
    entryComponents: []
})

class LoggedInUsersModule { }
export {LoggedInUsersModule}