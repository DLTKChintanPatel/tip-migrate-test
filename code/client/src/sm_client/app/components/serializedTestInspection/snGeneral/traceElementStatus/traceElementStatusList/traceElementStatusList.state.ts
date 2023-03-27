import {Ng2StateDeclaration} from "@uirouter/angular";
import {TraceElementStatusList} from './traceElementStatusList.component';

export const traceElementStatusListState: Ng2StateDeclaration = { 
  name: "app.traceelementstatus.traceelementstatuslist",
  url: "/traceelementstatuslist",
  component: TraceElementStatusList
};