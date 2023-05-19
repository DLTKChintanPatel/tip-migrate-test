import {Ng2StateDeclaration} from "@uirouter/angular";
import {SerialNumAssignmentsQuery} from './serialNumAssignmentsQuery.component';

export const SerialNumAssignmentsQueryState: Ng2StateDeclaration = { 
  name: "app.serialnumassignments.serialnumassignmentsquery",
  url: "/serialnumassignmentsquery",
  component: SerialNumAssignmentsQuery,
  params:   {
    "accessType": null,
  },
};
