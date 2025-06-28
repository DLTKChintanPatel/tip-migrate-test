

import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { SourceNcCriteriaSelectComponent } from "./sourceNcCriteriaSelect.component";
import { sourceNcCriteriaSelectState } from "./sourceNcCriteriaSelect.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        UIRouterModule.forChild({
            states: [
                sourceNcCriteriaSelectState
            ]
        }),
    ],
    declarations: [ SourceNcCriteriaSelectComponent ]
})

export class SourceNcCriteriaSelectModule {};