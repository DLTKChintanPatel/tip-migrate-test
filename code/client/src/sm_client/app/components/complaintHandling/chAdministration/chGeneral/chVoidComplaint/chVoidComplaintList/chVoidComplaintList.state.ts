import {Ng2StateDeclaration} from "@uirouter/angular";
import {ChVoidComplaintList} from './chVoidComplaintList.component';

export const chVoidComplaintListState: Ng2StateDeclaration = { 
  name: "app.chvoidcomplaint.chvoidcomplaintlist",
  url: "/chvoidcomplaintlist",
  component: ChVoidComplaintList
};