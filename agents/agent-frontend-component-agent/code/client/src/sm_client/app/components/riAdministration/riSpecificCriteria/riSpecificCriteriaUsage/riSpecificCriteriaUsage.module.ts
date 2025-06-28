import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { riSpecificCriteriaUsageState } from './riSpecificCriteriaUsage.state';
import { RiSpecificCriteriaUsage } from './riSpecificCriteriaUsage.component';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { GenericCodeMaintenanceFormViewModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";

@NgModule({
  imports: [
    GridModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        riSpecificCriteriaUsageState
      ]
    }),
  ],
  declarations: [RiSpecificCriteriaUsage]
})
class RiSpecificCriteriaUsageModule { }

export { RiSpecificCriteriaUsageModule };