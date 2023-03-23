import {Ng2StateDeclaration} from "@uirouter/angular";
import {TraceableElementTransactionsList} from './traceableElementTransactionsList.component';

export const traceableElementTransactionsListState: Ng2StateDeclaration = { 
  name: "app.traceableelementtransactions.traceableelementtransactionslist",
  url: "/traceableelementtransactionslist",
  component: TraceableElementTransactionsList
};