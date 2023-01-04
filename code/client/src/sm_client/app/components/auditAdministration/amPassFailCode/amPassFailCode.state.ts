import {Ng2StateDeclaration} from "@uirouter/angular";
import {AmPassFailCode} from './amPassFailCode.component';

export const amPassFailCodeState: Ng2StateDeclaration = { 
  name: "app.ampassfailcode",
  url: "/ampassfailcode",
  component: AmPassFailCode,
  abstract: true
};