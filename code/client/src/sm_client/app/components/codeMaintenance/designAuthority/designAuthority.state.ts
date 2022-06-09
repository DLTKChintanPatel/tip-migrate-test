import {Ng2StateDeclaration} from "@uirouter/angular";
import {DesignAuthority} from './designAuthority.component';
 
export const designAuthorityState: Ng2StateDeclaration = {
  name: "app.codemaintenance.designauthority",
  url: "/designauthority",
  component: DesignAuthority,
  abstract: true,
};