import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { RiCommonCriteriaList } from "./riCommonCriteriaList.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { riCommonCriteriaListState } from ...;

@NgModule({
    imports: [
      CommonModule,
      GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ RiCommonCriteriaList ],
})

class RiCommonCriteriaListModule { }

