import { Ng2StateDeclaration } from "@uirouter/angular";
import { CmIdentificationComponent } from "src/sm_client/app/components/changeManagement/cmIdentification/cmIdentification.component";

export const fmeTypeUiConfigFmeIdentificationState: Ng2StateDeclaration = { 
  name: "app.fmetype.fmetypeuiconfig.fmeidentification",
  url: "/fmeidentification",
  component: CmIdentificationComponent   // put proper component here
};