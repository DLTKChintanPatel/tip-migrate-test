import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TraceableBOMUpperListComponent } from "./traceableBOMUpperList.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { traceableBOMUpperListState } from ...;

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [TraceableBOMUpperListComponent]
})

class TraceableBOMUpperListModule {};

export { TraceableBOMUpperListModule };