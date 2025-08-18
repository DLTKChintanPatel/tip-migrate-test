import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { BrowserModule } from "@angular/platform-browser";
import { FormsModule } from "@angular/forms";

import { GridModule } from "../../tipBasicComponents/grid/grid.module";
// MIGRATION: State files will be converted to Angular Router routes
// import { ipInspectListState } from ...;
import { IpInspectListComponent } from "./ipInspectList.component";
import { DxCheckBoxModule } from "devextreme-angular";
import { TipPivotGridModule } from "../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.module";
import { QueryBuilderModule } from "../../tipBasicComponents/query-builder/query-builder.module";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        BrowserModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        GridModule,DxCheckBoxModule,
        TipPivotGridModule,
        QueryBuilderModule
    ],
    declarations: [IpInspectListComponent],
})

export class IpInspectListModule {};

