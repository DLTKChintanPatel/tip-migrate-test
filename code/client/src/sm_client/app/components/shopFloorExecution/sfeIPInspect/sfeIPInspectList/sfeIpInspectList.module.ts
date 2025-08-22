import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";// MIGRATION: Replacing UI-Router with Angular Router
// 
import { BrowserModule } from "@angular/platform-browser";
import { FormsModule } from "@angular/forms";

import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { DxCheckBoxModule } from "devextreme-angular";
import { TipPivotGridModule } from "src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.module";
import { QueryBuilderModule } from "src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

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

