import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RiCommonCriteriaUsage } from "./riCommonCriteriaUsage.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { riCommonCriteriaUsageState } from ...;
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
      CommonModule,
      GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ RiCommonCriteriaUsage ],
})

class RiCommonCriteriaUsageModule { }

