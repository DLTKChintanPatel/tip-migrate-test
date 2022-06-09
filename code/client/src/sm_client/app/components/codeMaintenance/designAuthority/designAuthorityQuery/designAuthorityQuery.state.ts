import {Ng2StateDeclaration} from "@uirouter/angular";
import {DesignAuthorityQuery} from './designAuthorityQuery.component';
 
export const designAuthorityQueryState: Ng2StateDeclaration = {
  name: "app.codemaintenance.designauthority.designauthorityquery",
  url: "/designauthorityquery",
  component: DesignAuthorityQuery
};
