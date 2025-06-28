import { Ng2StateDeclaration } from "@uirouter/angular";
import { RskIdentificationComponent } from "src/sm_client/app/components/riskManagement/rskIdentification/rskIdentification.component";

export const rskTypeUiConfigRskIdentificationState: Ng2StateDeclaration = { 
  name: "app.rsktype.rsktypeuiconfig.rskidentification",
  url: "/rskidentification",
  component: RskIdentificationComponent,
};
