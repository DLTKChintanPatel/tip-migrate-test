import {Ng2StateDeclaration} from "@uirouter/angular";
import {GtPmHistory} from './gtPmHistory.component';

export const gtPmHistoryState: Ng2StateDeclaration = {
  name: "app.codemaintenance.gtpmhistory",
  url: "/gtpmhistory",
  component: GtPmHistory
};
