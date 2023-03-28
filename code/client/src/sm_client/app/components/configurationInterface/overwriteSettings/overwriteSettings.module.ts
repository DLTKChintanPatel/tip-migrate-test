


import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { OverwriteSettingsComponent } from "./overwriteSettings.component";
import { overwriteSettingsState } from "./overwriteSettings.state";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        UIRouterModule.forChild({
            states: [
                overwriteSettingsState
            ]
        }),
    ],
    declarations: [ OverwriteSettingsComponent ]
})

export class OverwriteSettingsModule {};