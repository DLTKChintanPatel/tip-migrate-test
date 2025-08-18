import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";

// MIGRATION: State files will be converted to Angular Router routes
// import { rskProcessReportTypeListState } from ...;
import { RskProcessReportTypeList } from './rskProcessReportTypeList.component';
import {GridModule} from "../../../../../tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [RskProcessReportTypeList]
})
class RskProcessReportTypeListModule { }

export { RskProcessReportTypeListModule };
