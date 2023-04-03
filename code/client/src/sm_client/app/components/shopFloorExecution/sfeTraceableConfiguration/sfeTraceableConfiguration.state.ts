import { Ng2StateDeclaration } from "@uirouter/angular";
import { TraceableConfiguration } from "../../traceableConfigurationAngular/traceableConfiguration.component";

export const sfeTraceableConfigurationState: Ng2StateDeclaration = {
  name: 'app.shopfloorexecution.sfetraceableconfiguration',
  url:  '/sfetraceableconfiguration',
  component: TraceableConfiguration,
};