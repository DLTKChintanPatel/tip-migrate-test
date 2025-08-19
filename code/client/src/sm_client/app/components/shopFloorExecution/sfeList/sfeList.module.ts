import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { SfeQueryBuilderModule } from "../../tipBasicComponents/sfe-query-builder/sfe-query-builder.module";
import { TipConditionFormatModule } from "../../tipBasicComponents/tip-condition-format/tip-condition-format.module";
import { SfeListComponent } from "./sfeList.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { sfeListState } from ...;

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        SfeQueryBuilderModule,
        FormsModule,
        TipConditionFormatModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [
        SfeListComponent
    ],
    exports: [
        SfeListComponent
    ]
})
