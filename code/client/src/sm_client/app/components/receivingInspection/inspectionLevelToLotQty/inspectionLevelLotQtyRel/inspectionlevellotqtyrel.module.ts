import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { inspectionlevellotqtyrelState } from "./inspectionlevellotqtyrel.state";
import { Inspectionlevellotqtyrel } from "./inspectionlevellotqtyrel.component";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                inspectionlevellotqtyrelState
            ]
        })
    ],
    declarations: [ Inspectionlevellotqtyrel ]
})

export class InspectionlevellotqtyrelModule {};