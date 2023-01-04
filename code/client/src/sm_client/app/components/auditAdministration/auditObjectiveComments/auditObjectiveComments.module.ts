import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { AuditObjectiveCommentsQueryModule } from './auditObjectiveCommentsQuery/auditObjectiveCommentsQuery.module';
import { AuditObjectiveCommentsListModule } from './auditObjectiveCommentsList/auditObjectiveCommentsList.module';
import { AuditObjectiveCommentsFormViewModule } from './auditObjectiveCommentsForm/auditObjectiveCommentsFormView.module';
import { AuditObjectiveComments }  from './auditObjectiveComments.component';
import { auditObjectiveCommentsState } from './auditObjectiveComments.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        auditObjectiveCommentsState
      ]
    }),
    AuditObjectiveCommentsQueryModule,
    AuditObjectiveCommentsListModule,
    AuditObjectiveCommentsFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ AuditObjectiveComments ],
  entryComponents: []
})
class AuditObjectiveCommentsModule { }

export { AuditObjectiveCommentsModule };
