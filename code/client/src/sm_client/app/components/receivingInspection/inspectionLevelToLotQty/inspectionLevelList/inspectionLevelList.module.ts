import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { inspectionLevelListState } from "./inspectionLevelList.state";
import { InspectionLevelList } from "./inspectionLevelList.component";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        UIRouterModule.forChild({
            states: [
                inspectionLevelListState
            ]
        })
    ],
    declarations: [ InspectionLevelList ]
})

export class InspectionLevelListModule {};