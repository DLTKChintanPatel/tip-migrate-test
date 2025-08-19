import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { TipInfoDrilldownModule } from "../../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { SfeTestInspectListComponent } from "./sfeTestInspectList.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { sfeTestInspectListState } from ...;

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        BrowserModule,
        GridModule,
        TipInfoDrilldownModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [SfeTestInspectListComponent],
})

