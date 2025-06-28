import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { specificCriteriaUsageState } from './specificCriteriaUsage.state';
import { SpecificCriteriaUsage } from './specificCriteriaUsage.component';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";

@NgModule({
  imports: [
    GridModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        specificCriteriaUsageState
      ]
    }),
  ],
  declarations: [SpecificCriteriaUsage]
})
class SpecificCriteriaUsageModule { }

export { SpecificCriteriaUsageModule };