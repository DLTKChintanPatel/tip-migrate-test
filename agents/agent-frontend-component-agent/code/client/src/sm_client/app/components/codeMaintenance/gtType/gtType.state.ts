import {Ng2StateDeclaration} from "@uirouter/angular";
import { GtType } from './gtType.component';

export const gtTypeState: Ng2StateDeclaration = { 
  name: "app.gttype",
  url: "/gttype",
  component: GtType,
  abstract: true
};