import {Ng2StateDeclaration} from "@uirouter/angular";
import {ChVoidComplaint} from './chVoidComplaint.component';

export const chVoidComplaintState: Ng2StateDeclaration = { 
  name: "app.chvoidcomplaint",
  url: "/chvoidcomplaint",
  component: ChVoidComplaint,
  abstract: true
};