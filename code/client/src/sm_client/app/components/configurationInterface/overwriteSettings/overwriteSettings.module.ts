


import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { OverwriteSettingsComponent } from "./overwriteSettings.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { overwriteSettingsState } from ...;


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ OverwriteSettingsComponent ]
})

export class OverwriteSettingsModule {};