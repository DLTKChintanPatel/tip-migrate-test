import {Ng2StateDeclaration} from "@uirouter/angular";
import {CapabilityCode} from './capabilityCode.component';

export const capabilityCodeState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.capabilitycode",
  url: "/capabilitycode",
  component: CapabilityCode,
  abstract: true
};