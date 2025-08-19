import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { MotdList } from "./motdList.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { motdListState } from ...;
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { DxCheckBoxModule } from "devextreme-angular";


@NgModule({
    imports: [
        CommonModule,
        GridModule,
        DxCheckBoxModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ MotdList ]
})

export class MotdListModule {};