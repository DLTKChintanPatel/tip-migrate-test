import {Ng2StateDeclaration} from "@uirouter/angular";
import {InTransaction} from './inTransaction.component';

export const InTransactionState: Ng2StateDeclaration = { 
  name: "app.consumabletransaction.intransaction",
  url: "/intransaction",
  component: InTransaction
};