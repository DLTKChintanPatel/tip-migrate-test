import {Ng2StateDeclaration} from "@uirouter/angular";
import {TransactionLog} from './transactionLog.component';

export const transactionLogState: Ng2StateDeclaration = { 
  name: "app.accesscontrol.transactionlog",
  url: "/transactionlog",
  component: TransactionLog,
  abstract: true
};