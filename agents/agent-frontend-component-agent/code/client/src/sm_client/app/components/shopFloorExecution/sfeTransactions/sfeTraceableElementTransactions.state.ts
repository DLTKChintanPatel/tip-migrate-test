import {Ng2StateDeclaration} from "@uirouter/angular";
import { TraceableElementTransactions } from "../../serializedTestInspection/snGeneral/traceableElementTransactions/traceableElementTransactions.component";

export const sfeTraceableElementTransactionsState: Ng2StateDeclaration = { 
  name: "app.shopfloorexecution.sfetransactions",
  url: "/sfetransactions",
  component: TraceableElementTransactions,
  abstract: true
};