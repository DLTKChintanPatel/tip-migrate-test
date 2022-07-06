import {Ng2StateDeclaration} from "@uirouter/angular";
import {CapabilityCodeQuery} from './capabilityCodeQuery.component';

export const capabilityCodeQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.capabilitycode.capabilitycodequery",
  url: "/capabilitycodequery",
  component: CapabilityCodeQuery
};