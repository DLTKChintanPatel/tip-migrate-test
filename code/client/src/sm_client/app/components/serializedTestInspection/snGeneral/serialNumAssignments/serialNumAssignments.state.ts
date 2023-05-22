import {Ng2StateDeclaration} from "@uirouter/angular";
import {SerialNumAssignments} from './serialNumAssignments.component';

export const SerialNumAssignmentsState: Ng2StateDeclaration = { 
  name: "app.serialnumassignments",
  url: "/serialnumassignments",
  component: SerialNumAssignments,
  abstract: true
};
