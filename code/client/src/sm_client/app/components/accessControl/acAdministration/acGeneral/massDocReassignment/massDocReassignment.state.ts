import {Ng2StateDeclaration} from "@uirouter/angular";
import {MassDocReassignment} from './massDocReassignment.component';

export const massDocReassignmentState: Ng2StateDeclaration = { 
  name: "app.massdocreassignment",
  url: "/massdocreassignment",
  component: MassDocReassignment,
  abstract: true
};