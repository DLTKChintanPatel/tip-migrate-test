import {Ng2StateDeclaration} from "@uirouter/angular";
import {FmeReports} from './fmeReports.component';

export const fmeReportsState: Ng2StateDeclaration = { 
  name: "app.fmereports",
  url: "/fmereports",
  component: FmeReports,
  abstract: true
};