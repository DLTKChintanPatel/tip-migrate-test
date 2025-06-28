import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { programToNotificationRelationState } from "./programToNotificationRelation.state";
import { ProgramToNotificationRelationComponent } from "./programToNotificationRelation.component";
import { ProgramToNotificationRelationQueryModule } from "./programToNotificationRelationQuery/programToNotificationRelationQuery.module";
import { ProgramToNotificationRelationListModule } from "./programToNotificationRelationList/programToNotificationRelationList.module";
import { ProgramToNotificationRelationFormViewModule } from "./programToNotificationRelationFormView/programToNotificationRelationFormView.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
          states: [
            programToNotificationRelationState
          ]
        }),
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        ProgramToNotificationRelationQueryModule,
        ProgramToNotificationRelationListModule,
        ProgramToNotificationRelationFormViewModule,
    ],
    declarations: [ ProgramToNotificationRelationComponent],
})

class ProgramToNotificationRelationModule { }

export { ProgramToNotificationRelationModule };