'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { TraceableConfiguration } from "./traceableConfiguration.component";

export const TraceableConfigurationState: Ng2StateDeclaration = { 
  name: "app.traceableconfiguration",
  url: "/traceableconfiguration",
  component: TraceableConfiguration,
  abstract: true
};