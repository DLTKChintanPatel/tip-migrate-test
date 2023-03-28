import {Ng2StateDeclaration} from "@uirouter/angular";
import {CharManagement} from './charManagement.component';

export const charManagementState: Ng2StateDeclaration = { 
  name: "app.charmanagement",
  url: "/charmanagement",
  component: CharManagement,
  abstract: true,
  "params":   {
    "accessType": null,
    "module":     null
  }
};