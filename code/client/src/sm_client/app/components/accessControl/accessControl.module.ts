import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed

import { NgModule } from "@angular/core";
import { LoggedInUsersModule } from "./acAdministration/acGeneral/loggedInUsers/loggedInUsers.module";

import { ImportExportBuSettingsModule } from "./acAdministration/acProductSetup/importExportBuSettings/importExportBuSettings.module";
import { BusinessUnitSetupModule } from "./businessUnitSetup/businessUnitSetup.module";
import { LoginIdModule } from "./loginId/loginId.module";

import { RouterModule } from "@angular/router";
import { GlobalProductParametersModule } from "./acAdministration/acProductSetup/globalProductParameters/globalProductParameters.module";
import { ServerLogMaintenanceModule } from "./acAdministration/acGeneral/serverLogMaintenance/serverLogMaintenance.module";
import { AccessControlComponent } from "./accessControl.component";
import { AcSecurityGroupModule } from "./acAdministration/acGeneral/acSecurityGroup/acSecurityGroup.module";

@NgModule({
    imports: [
        CommonModule,
        LoginIdModule,
        BusinessUnitSetupModule,
        AcSecurityGroupModule,
        GlobalProductParametersModule,
        ImportExportBuSettingsModule,
        ServerLogMaintenanceModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
            {
                path: '',
                loadComponent: () => import('./acSecurityGroupModule').then(m => m.LoggedInUsersModule),
                children: []
            }
        ])
        // AccessControlComponent removed - standalone components don't need wrapper modules
    ],
})

export class AccessControlModule {};
