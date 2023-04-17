import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { AcSecurityGroupModule } from "./acAdministration/acGeneral/acSecurityGroup/acSecurityGroup.module";
import { LoggedInUsersModule } from "./acAdministration/acGeneral/loggedInUsers/loggedInUsers.module";
import { TransactionLogModule } from "./acAdministration/acGeneral/transactionLog/transactionLog.module";
import { AcWorkDayModule } from "./acAdministration/acProductSetup/acWorkDay/acWorkDay.module";
import { ImportExportBuSettingsModule } from "./acAdministration/acProductSetup/importExportBuSettings/importExportBuSettings.module";
import { BusinessUnitSetupModule } from "./businessUnitSetup/businessUnitSetup.module";
import { LoginIdModule } from "./loginId/loginId.module";
import { MenuItemAccessModule } from "./menuItemAccess/menuItemAccess.module";
import {
    GlobalProductParametersModule
} from "./acAdministration/acProductSetup/globalProductParameters/globalProductParameters.module";
import { ServerLogMaintenanceModule } from "./acAdministration/acGeneral/serverLogMaintenance/serverLogMaintenance.module";
import { UIRouterModule } from "@uirouter/angular";
import { accessControlState } from "./accessControl.state";
import { AccessControlComponent } from "./accessControl.component";

@NgModule({
    imports:[
        CommonModule,
        TransactionLogModule,
        AcWorkDayModule,
        LoginIdModule,
        MenuItemAccessModule,
        BusinessUnitSetupModule,
        AcSecurityGroupModule,
        GlobalProductParametersModule,
        ImportExportBuSettingsModule,
        ServerLogMaintenanceModule,
        UIRouterModule.forChild({
          states: [
            accessControlState
          ]
      }),
    ],
    declarations: [AccessControlComponent],
})

export class AccessControlModule {};
