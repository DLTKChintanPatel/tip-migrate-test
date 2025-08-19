import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { SpecificCalibrationListComponent } from "./specificCalibrationList.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { specificCalibrationListState } from ...;

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [SpecificCalibrationListComponent]
})

export class SpecificCalibrationListModule {  }