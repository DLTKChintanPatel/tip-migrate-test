import { Ng2StateDeclaration } from "@uirouter/angular";
import { ProgramToNotificationRelationComponent } from "./programToNotificationRelation.component";

export const programToNotificationRelationState: Ng2StateDeclaration = {
  name: "app.programtonotificationrelation",
  url: "/programtonotificationrelation",
  component: ProgramToNotificationRelationComponent,
  abstract: true
};