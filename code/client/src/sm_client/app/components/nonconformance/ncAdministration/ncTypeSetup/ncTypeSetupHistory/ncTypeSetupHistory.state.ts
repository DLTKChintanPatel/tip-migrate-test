import {Ng2StateDeclaration} from "@uirouter/angular";
import { NcTypeSetupHistory } from './ncTypeSetupHistory.component';

export const ncTypeSetupHistoryState: Ng2StateDeclaration = { 
  name: "app.nctypesetup.nctypesetuphistory",
  url: "/history",
  component: NcTypeSetupHistory
};