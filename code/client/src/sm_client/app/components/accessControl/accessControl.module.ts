import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { TransactionLogModule } from "./acAdministration/acGeneral/transactionLog/transactionLog.module";
import { AcWorkDayModule } from "./acAdministration/acProductSetup/acWorkDay/acWorkDay.module";

@NgModule({
    imports:[
        CommonModule,
        TransactionLogModule,
        AcWorkDayModule,
    ],
    declarations: [],
})

export class AccessControlModule {};