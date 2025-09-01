import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { BusinessUnitLaborDataSyncComponent } from "./businessUnitLaborDataSync.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { MaintenanceModule } from "./maintainence/maintainence.module";
import { OptionsModule } from "./options/options.module";
import { ScheduleModule } from './schedule/schedule.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        AgentLogModule,
        ScheduleModule,
        OptionsModule,
        MaintenanceModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./agentLogModule').then(m => m.BusinessUnitLaborDataSyncComponent)
  }
]),
        BusinessUnitLaborDataSyncComponent
    ],
})
export class BusinessUnitLaborDataSyncModule {};