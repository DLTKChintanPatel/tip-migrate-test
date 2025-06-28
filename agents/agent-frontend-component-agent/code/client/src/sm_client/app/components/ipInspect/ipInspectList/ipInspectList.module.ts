import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { BrowserModule } from "@angular/platform-browser";
import { FormsModule } from "@angular/forms";

import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { ipInspectListState } from "./ipInspectList.state";
import { IpInspectListComponent } from "./ipInspectList.component";
import { DxCheckBoxModule } from "devextreme-angular";
import { TipPivotGridModule } from "../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.module";
import { QueryBuilderModule } from "../../tipBasicComponents/query-builder/query-builder.module";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        BrowserModule,
        UIRouterModule.forChild({
            states: [
                ipInspectListState
            ]
          }),
        GridModule,
        DxCheckBoxModule,
        TipPivotGridModule,
        QueryBuilderModule
    ],
    declarations: [IpInspectListComponent],
})

export class IpInspectListModule {};

