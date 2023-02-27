import { Ng2StateDeclaration } from "@uirouter/angular";
import { FmeIdentificationComponent } from "src/sm_client/app/components/failureModeEffects/fmeIdentification/fmeIdentification.component";

export const fmeTypeUiConfigFmeIdentificationState: Ng2StateDeclaration = { 
  name: "app.fmetype.fmetypeuiconfig.fmeidentification",
  url: "/fmeidentification",
  component: FmeIdentificationComponent
};