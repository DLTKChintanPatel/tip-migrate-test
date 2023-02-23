import { Ng2StateDeclaration } from "@uirouter/angular";
import { CmClosureComponent } from "src/sm_client/app/components/changeManagement/cmClosure/cmClosure.component";

export const fmeTypeUiConfigFmeClosureState: Ng2StateDeclaration = { 
  name: "app.fmetype.fmetypeuiconfig.fmeclosure",
  url: "/fmeclosure",
  component: CmClosureComponent       // put proper component here
};
