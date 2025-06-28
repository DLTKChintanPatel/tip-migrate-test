import {Ng2StateDeclaration} from "@uirouter/angular";
import {TmReports} from './tmReports.component';

export const tmReportsState: Ng2StateDeclaration = { 
  name: "app.trainingmanagement.tmreports",
  url: "/tmreports",
  component: TmReports,
  abstract: true
};