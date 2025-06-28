import {Ng2StateDeclaration} from "@uirouter/angular";
import {NcReportsPareto} from './ncReportsPareto.component';

export const ncReportsParetoState: Ng2StateDeclaration = { 
  name: "app.ncreports.ncreportspareto",
  url: "/ncreportspareto",
  component: NcReportsPareto,
};