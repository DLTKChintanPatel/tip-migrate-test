import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { QueryBuilderModule } from "../../tipBasicComponents/query-builder/query-builder.module";
import { TipPivotGridModule } from "../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.module";

import { CmListComponent } from "./cmList.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { cmListState } from ...;

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        QueryBuilderModule,
        TipPivotGridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [
        CmListComponent
    ],
    exports: [
        CmListComponent
    ]
})
export class CmListModule {}