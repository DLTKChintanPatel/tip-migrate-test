import {Ng2StateDeclaration} from "@uirouter/angular";
import {AuditObjectiveComments} from './auditObjectiveComments.component';

export const auditObjectiveCommentsState: Ng2StateDeclaration = { 
  name: "app.auditobjectivecomments",
  url: "/auditobjectivecomments",
  component: AuditObjectiveComments,
  abstract: true
};