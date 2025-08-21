import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { ProgramToNotificationRelationComponent } from "./programToNotificationRelation.component";
import { ProgramToNotificationRelationQueryModule } from "./programToNotificationRelationQuery/programToNotificationRelationQuery.module";
import { ProgramToNotificationRelationListModule } from "./programToNotificationRelationList/programToNotificationRelationList.module";
import { ProgramToNotificationRelationFormViewModule } from './programToNotificationRelationFormView/programToNotificationRelationFormView.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        GenericCodeMaintenanceModule,GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        ProgramToNotificationRelationQueryModule,
        ProgramToNotificationRelationListModule,
        ProgramToNotificationRelationFormViewModule],
    declarations: [ ProgramToNotificationRelationComponent],})

class ProgramToNotificationRelationModule { }

export { ProgramToNotificationRelationModule };