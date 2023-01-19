import {Ng2StateDeclaration} from "@uirouter/angular";
import { DmTypeActivation } from './dmTypeActivation.component';

export const dmTypeActivationState: Ng2StateDeclaration = { 
  name: "app.dmtype.dmtypeactivation",
  url: "/dmtypeactivation",
  component: DmTypeActivation,
  abstract: true
};