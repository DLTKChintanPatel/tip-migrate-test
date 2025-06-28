import { Ng2StateDeclaration } from "@uirouter/angular";
import { RskProcessingComponent } from "src/sm_client/app/components/riskManagement/rskProcessing/rskProcessing.component";

export const rskTypeUiConfigRskProcessingState: Ng2StateDeclaration = { 
  name: "app.rsktype.rsktypeuiconfig.rskprocessing",
  url: "/rskprocessing",
  component: RskProcessingComponent,
};
