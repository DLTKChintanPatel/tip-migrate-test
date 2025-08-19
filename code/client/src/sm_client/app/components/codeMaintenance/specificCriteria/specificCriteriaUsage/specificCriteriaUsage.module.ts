import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { specificCriteriaUsageState } from ...;
import { SpecificCriteriaUsage } from './specificCriteriaUsage.component';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";

@NgModule({
  imports: [
    GridModule,
    GenericCodeMaintenanceFormViewModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [SpecificCriteriaUsage]
})
class SpecificCriteriaUsageModule { }

export { SpecificCriteriaUsageModule };