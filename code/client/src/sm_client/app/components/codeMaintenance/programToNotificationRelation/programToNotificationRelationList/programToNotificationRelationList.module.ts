import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";
import { ProgramToNotificationRelationListComponent } from "./programToNotificationRelationList.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { programToNotificationRelationListState } from ...;

@NgModule({
    imports: [
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        GenericCodeMaintenanceListModule,],
    declarations: [ ProgramToNotificationRelationListComponent ],
})

class ProgramToNotificationRelationListModule { }

export { ProgramToNotificationRelationListModule };