import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { auditObjectiveCommentsListState } from './auditObjectiveCommentsList.state';
import { AuditObjectiveCommentsList } from './auditObjectiveCommentsList.component';
import { GenericCodeMaintenanceListModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        auditObjectiveCommentsListState
      ]
    }),
  ],
  declarations: [AuditObjectiveCommentsList]
})
class AuditObjectiveCommentsListModule { }

export { AuditObjectiveCommentsListModule };
