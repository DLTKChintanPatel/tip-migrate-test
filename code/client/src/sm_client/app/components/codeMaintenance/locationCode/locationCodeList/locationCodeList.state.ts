import {Ng2StateDeclaration} from "@uirouter/angular";
import {LocationCodeList} from './locationCodeList.component';

export const locationCodeListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.locationcode.locationcodelist",
  url: "/locationcodelist",
  component: LocationCodeList
};