import {Ng2StateDeclaration} from "@uirouter/angular";
import {DesignAuthorityList} from './designAuthorityList.component';
 
export const designAuthorityListState: Ng2StateDeclaration = {
  name: "app.codemaintenance.designauthority.designauthoritylist",
  url: "/designauthoritylist",
  component: DesignAuthorityList
};
