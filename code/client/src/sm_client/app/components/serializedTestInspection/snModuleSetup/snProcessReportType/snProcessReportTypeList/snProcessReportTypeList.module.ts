import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";

// MIGRATION: State files will be converted to Angular Router routes
// import { snProcessReportTypeListState } from ...;
import { SnProcessReportTypeList } from './snProcessReportTypeList.component';
import {GridModule} from "../../../../tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [SnProcessReportTypeList]
})
class SnProcessReportTypeListModule { }

export { SnProcessReportTypeListModule };
