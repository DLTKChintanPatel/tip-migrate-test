import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { BrowserModule } from "@angular/platform-browser";
import { FormsModule } from "@angular/forms";

import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { DxCheckBoxModule } from "devextreme-angular";
import { TipPivotGridModule } from "../../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.module";
import { QueryBuilderModule } from "../../../tipBasicComponents/query-builder/query-builder.module";
import { sfeIpInspectListState } from "./sfeIpInspectList.state";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        BrowserModule,
        UIRouterModule.forChild({
            states: [
                sfeIpInspectListState
            ]
          }),
        GridModule,
        DxCheckBoxModule,
        TipPivotGridModule,
        QueryBuilderModule
    ],
})

export class SfeIpInspectListModule {};

