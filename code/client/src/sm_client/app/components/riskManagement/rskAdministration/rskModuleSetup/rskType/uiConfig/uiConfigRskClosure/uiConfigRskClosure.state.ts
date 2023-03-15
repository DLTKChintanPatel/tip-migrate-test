import { Ng2StateDeclaration } from "@uirouter/angular";
import { RskClosureComponent } from "src/sm_client/app/components/riskManagement/rskClosure/rskClosure.component";

export const rskTypeUiConfigRskClosureState: Ng2StateDeclaration = { 
  name: "app.rsktype.rsktypeuiconfig.rskclosure",
  url: "/rskclosure",
  component: RskClosureComponent,
};
