import {Ng2StateDeclaration} from "@uirouter/angular";
import {CapabilityCodeList} from './capabilityCodeList.component';

export const capabilityCodeListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.capabilitycode.capabilitycodelist",
  url: "/capabilitycodelist",
  component: CapabilityCodeList
};