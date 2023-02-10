import { Ng2StateDeclaration } from "@uirouter/angular";
import { CmProcessingComponent } from "src/sm_client/app/components/changeManagement - Angular/cmProcessing/CmProcessing.component";

export const cmTypeUiConfigCmProcessingState: Ng2StateDeclaration = { 
  name: "app.cmtype.cmtypeuiconfig.cmprocessing",
  url: "/cmprocessing",
  component: CmProcessingComponent,
};