import {Ng2StateDeclaration} from "@uirouter/angular";
import {NcDailyActivityLog} from './ncDailyActivityLog.component';

export const ncDailyActivityLogState: Ng2StateDeclaration = { 
  name: "app.ncreports.ncdailyactivitylog",
  url: "/ncdailyactivitylog",
  component: NcDailyActivityLog,
};