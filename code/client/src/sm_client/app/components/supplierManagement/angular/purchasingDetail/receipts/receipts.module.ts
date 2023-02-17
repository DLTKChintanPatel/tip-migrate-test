import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { receiptsState } from "./receipts.state";
import { Receipts } from "./receipts.component";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                receiptsState
            ]
        })
    ],
    declarations: [ Receipts ]
})

export class ReceiptsModule {};