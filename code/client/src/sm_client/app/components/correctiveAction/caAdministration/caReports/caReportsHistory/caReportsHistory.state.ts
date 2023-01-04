import {Ng2StateDeclaration} from "@uirouter/angular";
import {CaReportsHistory} from './caReportsHistory.component';

export const caReportsHistoryState: Ng2StateDeclaration = {
  name: "app.careports.careportshistory",
  url: "/careportshistory",
  component: CaReportsHistory
};
