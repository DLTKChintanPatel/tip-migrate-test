import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { BrowserModule } from "@angular/platform-browser";
import { FormsModule } from "@angular/forms";

import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { DxCheckBoxModule } from "devextreme-angular";
import { TipPivotGridModule } from "../../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.module";
import { QueryBuilderModule } from "../../../tipBasicComponents/query-builder/query-builder.module";
// MIGRATION: State files will be converted to Angular Router routes
// import { sfeIpInspectListState } from ...;


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        BrowserModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        GridModule,
        DxCheckBoxModule,
        TipPivotGridModule,
        QueryBuilderModule
    ],
})

export class SfeIpInspectListModule {};

