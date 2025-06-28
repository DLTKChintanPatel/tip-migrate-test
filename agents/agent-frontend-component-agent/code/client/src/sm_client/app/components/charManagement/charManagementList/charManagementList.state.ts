import {Ng2StateDeclaration} from "@uirouter/angular";
import {CharManagementList} from './charManagementList.component';

export const charManagementListState: Ng2StateDeclaration = { 
  name: "app.charmanagement.charmanagementlist",
  url: "/charmanagementlist",
  component: CharManagementList
};