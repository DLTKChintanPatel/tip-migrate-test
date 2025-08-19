import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { SfeOperationsComponent } from "./sfeOperations.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { sfeOperationsState } from ...;


@NgModule({
    imports: [
        CommonModule,
        GridModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [
        SfeOperationsComponent
    ],
    exports: [
        SfeOperationsComponent
    ]
})
