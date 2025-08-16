import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { SfeTestInspectNcCreateComponent } from "./sfeTestInspectNcCreate.component";
import { sfeTestInspectNcCreateState } from "./sfeTestInspectNcCreate.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        UIRouterModule.forChild({
            states: [
                sfeTestInspectNcCreateState
            ]
          })
    ],
    declarations: [SfeTestInspectNcCreateComponent],
})

export class SfeTestInspectNcCreateModule {};