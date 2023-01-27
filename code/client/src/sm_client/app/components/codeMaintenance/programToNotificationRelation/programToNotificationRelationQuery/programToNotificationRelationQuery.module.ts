import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { programToNotificationRelationQueryState } from "./programToNotificationRelationQuery.state";
import { GenericCodeMaintenanceQueryModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { ProgramToNotificationRelationQueryComponent } from "./programToNotificationRelationQuery.component";
import { ProgramFindFormModule } from "../../../common/findFormAngular/programFindForm/programFindForm.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
          states: [
            programToNotificationRelationQueryState
          ]
        }),
        GenericCodeMaintenanceQueryModule,
        GenericCodeMaintenanceQueryButtonRowModule,
        ProgramFindFormModule,
    ],
    declarations: [ ProgramToNotificationRelationQueryComponent ],
})

class ProgramToNotificationRelationQueryModule { }

export { ProgramToNotificationRelationQueryModule };