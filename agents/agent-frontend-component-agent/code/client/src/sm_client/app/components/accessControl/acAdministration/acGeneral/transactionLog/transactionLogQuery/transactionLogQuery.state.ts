import {Ng2StateDeclaration} from "@uirouter/angular";
import {TransactionLogQuery} from './transactionLogQuery.component';

export const transactionLogQueryState: Ng2StateDeclaration = { 
  name: "app.accesscontrol.transactionlog.transactionlogquery",
  url: "/transactionlogquery",
  component: TransactionLogQuery
};