import { Ng2StateDeclaration } from "@uirouter/angular";
import { NcActionHistoryComponent } from "../../../nonconformance/ncActionHistory/ncActionHistory.component";

export const sfeNcActionHistoryState: Ng2StateDeclaration = {
  name: 'app.shopfloorexecution.sfenonconformance.sfencactionhistory',
  url:  '/sfencactionhistory',
  component: NcActionHistoryComponent,
};