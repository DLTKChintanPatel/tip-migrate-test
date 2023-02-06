import { Ng2StateDeclaration } from "@uirouter/angular";
import { CmIdentificationComponent } from "src/sm_client/app/components/changeManagement - Angular/cmIdentification/cmIdentification.component";

export const cmTypeUiConfigCmIdentificationState: Ng2StateDeclaration = { 
  name: "app.cmtype.cmtypeuiconfig.cmidentification",
  url: "/cmidentification",
  component: CmIdentificationComponent,
};
