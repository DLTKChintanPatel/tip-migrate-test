import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { ViewDpmResultsListModule } from './viewDpmResultsList/viewDpmResultsList.module';
import { ViewDpmResultsFormViewModule } from './viewDpmResultsFormView/viewDpmResultsFormView.module';
import { ViewDpmResults }  from './viewDpmResults.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
// import { ViewDpmResultsIpRecordModule } from './viewDpmResults.component';

@NgModule({
    imports: [
        CommonModule,
        ViewDpmResultsQueryModule,
        ViewDpmResultsListModule,
        ViewDpmResultsFormViewModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        // ViewDpmResultsIpRecordModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./viewDpmResultsQueryModule').then(m => m.ViewDpmResultsListModule),
    children: []
  }
]),
        ViewDpmResults
    ],
})
class ViewDpmResultsModule { }

export { ViewDpmResultsModule };
