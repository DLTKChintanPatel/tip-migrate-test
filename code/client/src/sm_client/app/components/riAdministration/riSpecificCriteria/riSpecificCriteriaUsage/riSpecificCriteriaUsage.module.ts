import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// // MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { RiSpecificCriteriaUsage } from './riSpecificCriteriaUsage.component';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { GenericCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';

@NgModule({
  imports: [
    GridModule,
    GenericCodeMaintenanceFormViewModule,
        // MIGRATION: Angular Router will be configured separately
    ],
  declarations: [RiSpecificCriteriaUsage],})
class RiSpecificCriteriaUsageModule { }

export { RiSpecificCriteriaUsageModule };