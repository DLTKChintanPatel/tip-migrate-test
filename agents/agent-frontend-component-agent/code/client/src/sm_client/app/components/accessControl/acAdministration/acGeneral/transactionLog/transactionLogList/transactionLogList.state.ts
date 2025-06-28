import {Ng2StateDeclaration} from "@uirouter/angular";
import {TransactionLogList} from './transactionLogList.component';

export const transactionLogListState: Ng2StateDeclaration = { 
  name: "app.accesscontrol.transactionlog.transactionloglist",
  url: "/transactionloglist",
  component: TransactionLogList
};