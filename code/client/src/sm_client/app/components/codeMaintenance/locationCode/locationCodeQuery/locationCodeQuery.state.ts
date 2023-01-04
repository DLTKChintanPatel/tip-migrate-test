import {Ng2StateDeclaration} from "@uirouter/angular";
import {LocationCodeQuery} from './locationCodeQuery.component';

export const locationCodeQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.locationcode.locationcodequery",
  url: "/locationcodequery",
  component: LocationCodeQuery
};