import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { receiptsState } from "./receipts.state";
import { Receipts } from "./receipts.component";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                receiptsState
            ]
        }),
        GridModule
    ],
    declarations: [ Receipts ]
})

export class ReceiptsModule {};