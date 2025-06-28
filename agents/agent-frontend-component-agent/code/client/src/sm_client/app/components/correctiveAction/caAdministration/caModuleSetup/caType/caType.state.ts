import {Ng2StateDeclaration} from "@uirouter/angular";
import { CaType } from './caType.component';

export const caTypeState: Ng2StateDeclaration = { 
  name: "app.catype",
  url: "/catype",
  component: CaType,
  abstract: true
};