import {Ng2StateDeclaration} from "@uirouter/angular";
import {TraceElementStatus} from './traceElementStatus.component';

export const traceElementStatusState: Ng2StateDeclaration = { 
  name: "app.traceelementstatus",
  url: "/traceelementstatus",
  component: TraceElementStatus,
  abstract: true
};