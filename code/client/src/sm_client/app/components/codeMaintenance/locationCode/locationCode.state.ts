import {Ng2StateDeclaration} from "@uirouter/angular";
import {LocationCode} from './locationCode.component';

export const locationCodeState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.locationcode",
  url: "/locationcode",
  component: LocationCode,
  abstract: true
};