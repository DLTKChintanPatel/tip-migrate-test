import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";
import { ProgramToNotificationRelationListComponent } from "./programToNotificationRelationList.component";
import { programToNotificationRelationListState } from "./programToNotificationRelationList.state";

@NgModule({
    imports: [
        UIRouterModule.forChild({
          states: [
            programToNotificationRelationListState
          ]
        }),
        GenericCodeMaintenanceListModule,
    ],
    declarations: [ ProgramToNotificationRelationListComponent ],
})

class ProgramToNotificationRelationListModule { }

export { ProgramToNotificationRelationListModule };