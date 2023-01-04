import {Ng2StateDeclaration} from "@uirouter/angular";
import {ViewConsumableTransactionsList} from './viewConsumableTransactionsList.component';

export const viewConsumableTransactionsListState: Ng2StateDeclaration = { 
  name: "app.viewconsumabletransactions.viewconsumabletransactionslist",
  url: "/viewconsumabletransactionslist",
  component: ViewConsumableTransactionsList
};