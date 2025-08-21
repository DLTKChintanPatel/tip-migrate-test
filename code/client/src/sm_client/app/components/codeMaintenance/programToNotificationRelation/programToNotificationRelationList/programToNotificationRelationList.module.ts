import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";
import { ProgramToNotificationRelationListComponent } from "./programToNotificationRelationList.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,

        GenericCodeMaintenanceListModule],
    declarations: [ ProgramToNotificationRelationListComponent ],})

class ProgramToNotificationRelationListModule { }

export { ProgramToNotificationRelationListModule };