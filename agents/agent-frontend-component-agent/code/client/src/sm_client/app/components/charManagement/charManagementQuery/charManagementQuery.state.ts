import {Ng2StateDeclaration} from "@uirouter/angular";
import {CharManagementQuery} from './charManagementQuery.component';

export const charManagementQueryState: Ng2StateDeclaration = { 
  name: "app.charmanagement.charmanagementquery",
  url: "/charmanagementquery",
  component: CharManagementQuery
};