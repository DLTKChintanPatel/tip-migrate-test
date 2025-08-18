import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

// MIGRATION: State files will be converted to Angular Router routes
// import { apqProcessReportTypeListState } from ...;
import { ApqProcessReportTypeList } from './apqProcessReportTypeList.component';
import {GenericCodeMaintenanceListModule} from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";
import {GridModule} from "../../../../../tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    GridModule,
    GenericCodeMaintenanceListModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [ApqProcessReportTypeList]
})
class ApqProcessReportTypeListModule { }

export { ApqProcessReportTypeListModule };
