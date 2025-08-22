import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { AuditObjectiveCommentsQueryModule } from './auditObjectiveCommentsQuery/auditObjectiveCommentsQuery.module';
import { AuditObjectiveCommentsListModule } from './auditObjectiveCommentsList/auditObjectiveCommentsList.module';
import { AuditObjectiveCommentsFormViewModule } from './auditObjectiveCommentsForm/auditObjectiveCommentsFormView.module';
import { AuditObjectiveComments }  from './auditObjectiveComments.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        AuditObjectiveCommentsQueryModule,
        AuditObjectiveCommentsListModule,
        AuditObjectiveCommentsFormViewModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        AuditObjectiveComments
    ],
})
class AuditObjectiveCommentsModule { }

export { AuditObjectiveCommentsModule };
