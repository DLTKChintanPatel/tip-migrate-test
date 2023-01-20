'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { TraceableBOMQuery } from "./traceableBOMQuery.component";

export const traceableBOMQueryState: Ng2StateDeclaration = { 
  name: "app.traceablebom.traceablebomquery",
  url: "/traceablebomquery",
  component: TraceableBOMQuery,
};