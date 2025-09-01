import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { LogEventsLogEventModule } from "../../../logEvents/logEventsLogEvent/logEventsLogEvent.module";
import { LogEventsViewEventModule } from "src/sm_client/app/components/logEvents/logEventsViewEvent/logEventsViewEvent.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        LogEventsLogEventModule,
        LogEventsViewEventModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./tcManageIndentureEventHistory.component').then(m => m., )
  }
]),
        TcManageIndentureEventHistoryComponent
    ],
})
export class TcManageIndentureEventHistoryModule {}