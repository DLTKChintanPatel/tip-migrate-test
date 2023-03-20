import { Ng2StateDeclaration } from "@uirouter/angular";
import { TraceableResult } from "src/sm_client/app/components/receivingInspectionAngular/receivingInspectionResult/traceableResult/traceableResult.component";

export const riSetupUiConfigTraceableResultState: Ng2StateDeclaration = { 
  name: "app.riparameters.uiconfiguration.traceableresult",
  url: "/traceableresult",
  component: TraceableResult,
};