import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { QueryBuilderModule } from "../../tipBasicComponents/query-builder/query-builder.module";
import { ApqListComponent } from "./apqList.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { apqListState } from ...;

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        QueryBuilderModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [
        ApqListComponent
    ],
    exports: [
        ApqListComponent
    ]
})
export class ApqListModule {}