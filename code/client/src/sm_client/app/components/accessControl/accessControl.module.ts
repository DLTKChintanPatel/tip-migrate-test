import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { TransactionLogModule } from "./acAdministration/acGeneral/transactionLog/transactionLog.module";
import { AcWorkDayModule } from "./acAdministration/acProductSetup/acWorkDay/acWorkDay.module";
import { LoginIdModule } from "./loginId/loginId.module";

@NgModule({
    imports:[
        CommonModule,
        TransactionLogModule,
        AcWorkDayModule,
        LoginIdModule,
    ],
    declarations: [],
})

export class AccessControlModule {};