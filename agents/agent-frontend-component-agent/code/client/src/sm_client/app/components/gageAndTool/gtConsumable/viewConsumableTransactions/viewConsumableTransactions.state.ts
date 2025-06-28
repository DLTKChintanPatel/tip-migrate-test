import {Ng2StateDeclaration} from "@uirouter/angular";
import {ViewConsumableTransactions} from './viewConsumableTransactions.component';

export const viewConsumableTransactionsState: Ng2StateDeclaration = { 
  name: "app.viewconsumabletransactions",
  url: "/viewconsumabletransactions",
  component: ViewConsumableTransactions,
  abstract: true
};