import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { inspectionLevelListState } from "./inspectionLevelList.state";
import { InspectionLevelList } from "./inspectionLevelList.component";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                inspectionLevelListState
            ]
        })
    ],
    declarations: [ InspectionLevelList ]
})

export class InspectionLevelListModule {};