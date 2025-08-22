import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router import disabled during Angular Router migration
// 
import { GenericCodeMaintenanceListComponent } from './genericCodeMaintenanceList.component';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
    imports: [
        GridModule,
        RouterModule,
        GenericCodeMaintenanceListComponent
    ],
    exports: [GenericCodeMaintenanceListComponent],
})
class GenericCodeMaintenanceListModule { }

export { GenericCodeMaintenanceListModule };