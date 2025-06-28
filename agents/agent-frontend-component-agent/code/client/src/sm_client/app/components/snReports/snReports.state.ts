import {Ng2StateDeclaration} from "@uirouter/angular";
import {SnReports} from './snReports.component';

export const snReportsState: Ng2StateDeclaration = { 
  name: "app.snreports",
  url: "/snreports",
  component: SnReports,
  abstract: true
};