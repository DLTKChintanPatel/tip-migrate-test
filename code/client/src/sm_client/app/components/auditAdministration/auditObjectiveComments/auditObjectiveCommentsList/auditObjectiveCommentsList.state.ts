import { Ng2StateDeclaration } from "@uirouter/angular";
import { AuditObjectiveCommentsList } from './auditObjectiveCommentsList.component';

export const auditObjectiveCommentsListState: Ng2StateDeclaration = {
  name: "app.auditobjectivecomments.auditobjectivecommentslist",
  url: "/auditobjectivecommentslist",
  component: AuditObjectiveCommentsList
};