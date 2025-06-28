import {Ng2StateDeclaration} from "@uirouter/angular";
import {TraceableElementTransactions} from './traceableElementTransactions.component';

export const traceableElementTransactionsState: Ng2StateDeclaration = { 
  name: "app.traceableelementtransactions",
  url: "/traceableelementtransactions",
  component: TraceableElementTransactions,
  abstract: true
};