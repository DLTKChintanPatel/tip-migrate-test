import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
// MIGRATION: State files will be converted to Angular Router routes
// import { riSpecificCriteriaUsageState } from ...;
import { RiSpecificCriteriaUsage } from './riSpecificCriteriaUsage.component';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { GenericCodeMaintenanceFormViewModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";

@NgModule({
  imports: [
    GridModule,
    GenericCodeMaintenanceFormViewModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [RiSpecificCriteriaUsage]
})
class RiSpecificCriteriaUsageModule { }

