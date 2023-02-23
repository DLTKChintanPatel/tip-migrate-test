import { Ng2StateDeclaration } from "@uirouter/angular";
import { CmProcessingComponent } from "src/sm_client/app/components/changeManagement/cmProcessing/CmProcessing.component";

export const fmeTypeUiConfigFmeProcessingState: Ng2StateDeclaration = { 
  name: "app.fmetype.fmetypeuiconfig.fmeprocessing",
  url: "/fmeprocessing",
  component: CmProcessingComponent   // put proper component here
};