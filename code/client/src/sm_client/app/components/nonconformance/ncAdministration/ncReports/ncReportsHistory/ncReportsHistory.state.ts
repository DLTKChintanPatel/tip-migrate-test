import {Ng2StateDeclaration} from "@uirouter/angular";
import {NcReportsHistory} from './ncReportsHistory.component';

export const ncReportsHistoryState: Ng2StateDeclaration = { 
  name: "app.ncreports.ncreportshistory",
  url: "/ncreportshistory",
  component: NcReportsHistory,
};