import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { TransactionLogModule } from "./acAdministration/acGeneral/transactionLog/transactionLog.module";

@NgModule({
    imports:[
        CommonModule,
        TransactionLogModule,
    ],
    declarations: [],
})

export class AccessControlModule {};