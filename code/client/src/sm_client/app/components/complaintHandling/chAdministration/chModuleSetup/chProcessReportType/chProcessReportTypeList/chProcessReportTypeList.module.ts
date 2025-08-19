import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

// MIGRATION: State files will be converted to Angular Router routes
// import { chProcessReportTypeListState } from ...;
import { ChProcessReportTypeList } from './chProcessReportTypeList.component';
import {GridModule} from "../../../../../tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [ChProcessReportTypeList]
})
class ChProcessReportTypeListModule { }

export { ChProcessReportTypeListModule };
