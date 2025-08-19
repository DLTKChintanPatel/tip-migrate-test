import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { chLetterTypeListState } from ...;
import { ChLetterTypeList } from "./chLetterTypeList.component";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";


@NgModule({
    imports: [
        CommonModule,
        GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ ChLetterTypeList ]
})

export class ChLetterTypeListModule {};