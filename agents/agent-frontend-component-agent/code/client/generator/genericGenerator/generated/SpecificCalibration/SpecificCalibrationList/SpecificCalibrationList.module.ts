import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { SpecificCalibrationListState } from "./SpecificCalibrationList.state";
import { SpecificCalibrationList } from "./SpecificCalibrationList.component";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                SpecificCalibrationListState
            ]
        })
    ],
    declarations: [ SpecificCalibrationList ]
})

export class SpecificCalibrationListModule {};