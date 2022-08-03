import {Ng2StateDeclaration} from "@uirouter/angular";
import {LocationCodeFormView} from './locationCodeFormView.component';

export const locationCodeFormViewState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.locationcode.locationcodeformview",
  url: "/locationcodeformview",
  component: LocationCodeFormView
};