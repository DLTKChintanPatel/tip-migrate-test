import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { TmSetupList } from "./tmSetupList.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { tmSetupListState } from ...;
import { FormsModule } from "@angular/forms";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ TmSetupList ]
})

export class TmSetupListModule {};