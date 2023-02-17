import {Ng2StateDeclaration} from "@uirouter/angular";
import {OutTransaction} from './outTransaction.component';

export const OutTransactionState: Ng2StateDeclaration = { 
  name: "app.consumabletransaction.outtransaction",
  url: "/outtransaction",
  component: OutTransaction
};