import {Ng2StateDeclaration} from "@uirouter/angular";
import {TraceElementStatusQuery} from './traceElementStatusQuery.component';

export const traceElementStatusQueryState: Ng2StateDeclaration = { 
  name: "app.traceelementstatus.traceelementstatusquery",
  url: "/traceelementstatusquery",
  component: TraceElementStatusQuery
};