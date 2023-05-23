import {Ng2StateDeclaration} from "@uirouter/angular";
import {SerialNumAssignmentsList} from './serialNumAssignmentsList.component';

export const SerialNumAssignmentsListState: Ng2StateDeclaration = { 
  name: "app.serialnumassignments.serialnumassignmentslist",
  url: "/serialnumassignmentslist",
  component: SerialNumAssignmentsList
};