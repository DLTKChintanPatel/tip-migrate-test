import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { SpecificCalibrationListComponent } from "./specificCalibrationList.component";
import { specificCalibrationListState } from "./specificCalibrationList.state";

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        UIRouterModule.forChild({
            states: [
                specificCalibrationListState,
            ],
        }),
    ],
    declarations: [SpecificCalibrationListComponent]
})

export class SpecificCalibrationListModule {  }