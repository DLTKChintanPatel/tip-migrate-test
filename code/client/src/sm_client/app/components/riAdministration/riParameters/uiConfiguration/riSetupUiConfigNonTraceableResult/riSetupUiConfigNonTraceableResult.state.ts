import { Ng2StateDeclaration } from "@uirouter/angular";
import { NonTraceableResult } from "src/sm_client/app/components/receivingInspectionAngular/receivingInspectionResult/nonTraceableResult/nonTraceableResult.component";

export const riSetupUiConfigNonTraceableResultState: Ng2StateDeclaration = { 
  name: "app.riparameters.uiconfiguration.nontraceableresult",
  url: "/nontraceableresult",
  component: NonTraceableResult,
};