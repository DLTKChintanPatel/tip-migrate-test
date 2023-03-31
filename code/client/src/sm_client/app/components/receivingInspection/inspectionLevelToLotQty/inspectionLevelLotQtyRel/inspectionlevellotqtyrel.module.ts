import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { inspectionlevellotqtyrelState } from "./inspectionlevellotqtyrel.state";
import { Inspectionlevellotqtyrel } from "./inspectionlevellotqtyrel.component";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        UIRouterModule.forChild({
            states: [
                inspectionlevellotqtyrelState
            ]
        })
    ],
    declarations: [ Inspectionlevellotqtyrel ]
})

export class InspectionlevellotqtyrelModule {};