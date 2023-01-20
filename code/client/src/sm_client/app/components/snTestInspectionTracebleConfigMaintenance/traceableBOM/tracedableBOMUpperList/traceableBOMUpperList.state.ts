'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { TraceableBOMUpperListComponent } from "./traceableBOMUpperList.component";

export const  traceableBOMUpperListState: Ng2StateDeclaration = { 
  name: "app.traceablebom.traceablebomupperlist",
  url: "/traceablebomupperlist",
  component: TraceableBOMUpperListComponent,
};