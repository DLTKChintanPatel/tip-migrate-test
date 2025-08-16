import { Ng2StateDeclaration } from "@uirouter/angular";
import { FmeProcessingComponent } from "../../../../../fmeProcessing/fmeProcessing.component";

export const fmeTypeUiConfigFmeProcessingState: Ng2StateDeclaration = { 
  name: "app.fmetype.fmetypeuiconfig.fmeprocessing",
  url: "/fmeprocessing",
  component: FmeProcessingComponent
};