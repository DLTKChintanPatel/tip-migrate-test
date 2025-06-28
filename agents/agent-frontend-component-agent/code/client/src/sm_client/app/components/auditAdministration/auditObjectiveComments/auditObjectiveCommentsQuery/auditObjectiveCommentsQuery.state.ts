import {Ng2StateDeclaration} from "@uirouter/angular";
import {AuditObjectiveCommentsQuery} from './auditObjectiveCommentsQuery.component';

export const auditObjectiveCommentsQueryState: Ng2StateDeclaration = { 
  name: "app.auditobjectivecomments.auditobjectivecommentsquery",
  url: "/auditobjectivecommentsquery",
  component: AuditObjectiveCommentsQuery
};