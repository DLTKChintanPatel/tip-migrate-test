import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";

// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { FailureModeList } from './failureModeList.component';
// MIGRATION: Removing incorrect import - GenericCodeMaintenanceListModule should not be imported from component file

@NgModule({
  imports: [
        // MIGRATION: Angular Router will be configured separately,
        RouterModule
    ],
  declarations: [FailureModeList],})
class FailureModeListModule { }

export { FailureModeListModule };
