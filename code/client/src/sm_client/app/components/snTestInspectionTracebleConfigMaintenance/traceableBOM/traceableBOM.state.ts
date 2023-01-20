'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { TraceableBOM } from "./traceableBOM.component";

export const traceableBOMState: Ng2StateDeclaration = { 
  name: "app.traceablebom",
  url: "/traceablebom",
  component: TraceableBOM,
  abstract: true
};