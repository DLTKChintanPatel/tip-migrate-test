import { Ng2StateDeclaration } from "@uirouter/angular";
import { CmProcessingComponent } from "src/sm_client/app/components/changeManagement/cmProcessing/cmProcessing.component";

export const cmTypeUiConfigCmProcessingState: Ng2StateDeclaration = { 
  name: "app.cmtype.cmtypeuiconfig.cmprocessing",
  url: "/cmprocessing",
  component: CmProcessingComponent,
};