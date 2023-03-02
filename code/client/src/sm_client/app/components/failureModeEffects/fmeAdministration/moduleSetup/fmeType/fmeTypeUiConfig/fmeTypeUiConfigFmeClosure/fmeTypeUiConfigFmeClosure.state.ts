import { Ng2StateDeclaration } from "@uirouter/angular";
import { FmeClosureComponent } from "src/sm_client/app/components/failureModeEffects/fmeClosure/fmeClosure.component";

export const fmeTypeUiConfigFmeClosureState: Ng2StateDeclaration = { 
  name: "app.fmetype.fmetypeuiconfig.fmeclosure",
  url: "/fmeclosure",
  component: FmeClosureComponent
};
