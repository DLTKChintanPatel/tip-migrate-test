import { Ng2StateDeclaration } from "@uirouter/angular";
import { CaIdentificationComponent } from "src/sm_client/app/components/correctiveAction/caIdentification/caIdentification.component";

export const caTypeUiConfigCaIdentificationState: Ng2StateDeclaration = { 
  name: "app.catype.catypeuiconfig.caidentification",
  url: "/caidentification",
  component: CaIdentificationComponent,
};