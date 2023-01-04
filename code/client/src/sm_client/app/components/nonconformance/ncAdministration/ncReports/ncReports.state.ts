import {Ng2StateDeclaration} from "@uirouter/angular";
import {NcReports} from './ncReports.component';

export const ncReportsState: Ng2StateDeclaration = { 
  name: "app.ncreports",
  url: "/ncreports",
  component: NcReports,
  abstract: true
};