import {Ng2StateDeclaration} from "@uirouter/angular";
import {CaReportsAging} from './caReportsAging.component';

export const caReportsAgingState: Ng2StateDeclaration = { 
  name: "app.careports.careportsaging",
  url: "/careportsaging",
  component: CaReportsAging
};