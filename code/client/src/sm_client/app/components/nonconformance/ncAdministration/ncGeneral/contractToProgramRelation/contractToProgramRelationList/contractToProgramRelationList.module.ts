import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { ModuleAccessGuard } from '../../guards/module-access.guard';

// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import {GenericCodeMaintenanceListModule} from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module';

@NgModule({
    imports: [
        GenericCodeMaintenanceListModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./contractToProgramRelationList').then(m => m., )
  }
]),
        ContractToProgramRelationList
    ],
})
class ContractToProgramRelationListModule { }

export { ContractToProgramRelationListModule };
