import {Ng2StateDeclaration} from "@uirouter/angular";
import {MassDocReassignmentList} from './massDocReassignmentList.component';

export const massDocReassignmentListState: Ng2StateDeclaration = { 
  name: "app.massdocreassignment.massdocreassignmentlist",
  url: "/massdocreassignmentlist",
  component: MassDocReassignmentList
};