import {Ng2StateDeclaration} from "@uirouter/angular";
import { DmType } from './dmType.component';

export const dmTypeState: Ng2StateDeclaration = { 
  name: "app.dmtype",
  url: "/dmtype",
  component: DmType,
  abstract: true
};