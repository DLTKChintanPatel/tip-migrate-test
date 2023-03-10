import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { LoggedInUsersModule } from "./acAdministration/acGeneral/loggedInUsers/loggedInUsers.module";
import { TransactionLogModule } from "./acAdministration/acGeneral/transactionLog/transactionLog.module";
import { AcWorkDayModule } from "./acAdministration/acProductSetup/acWorkDay/acWorkDay.module";
import { BusinessUnitSetupModule } from "./businessUnitSetup/businessUnitSetup.module";
import { LoginIdModule } from "./loginId/loginId.module";
import { MenuItemAccessModule } from "./menuItemAccessAngular/menuItemAccess.module";

@NgModule({
    imports:[
        CommonModule,
        TransactionLogModule,
        AcWorkDayModule,
        LoginIdModule,
        MenuItemAccessModule,
        BusinessUnitSetupModule
    ],
    declarations: [],
})

export class AccessControlModule {};