import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { QualitativeIndicatorList } from './qualitativeIndicatorList.component';
import { GenericCodeMaintenanceListModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module';

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule
    ],
  declarations: [QualitativeIndicatorList],})
class QualitativeIndicatorListModule { }

export { QualitativeIndicatorListModule };
