'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { TraceableBOMQueryComponent } from "./traceableBOMQuery.component";

export const traceableBOMQueryState: Ng2StateDeclaration = { 
  name: "app.traceablebom.traceablebomquery",
  url: "/traceablebomquery",
  component: TraceableBOMQueryComponent,
};