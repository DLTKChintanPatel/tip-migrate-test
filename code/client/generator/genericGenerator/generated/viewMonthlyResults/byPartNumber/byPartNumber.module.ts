import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { byPartNumberState } from "./byPartNumber.state";
import { ByPartNumber } from "./byPartNumber.component";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                byPartNumberState
            ]
        })
    ],
    declarations: [ ByPartNumber ]
})

export class ByPartNumberModule {};