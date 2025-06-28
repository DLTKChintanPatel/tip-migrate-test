import { Ng2StateDeclaration } from "@uirouter/angular";
import { ChIdentificationComponent } from "src/sm_client/app/components/complaintHandling/chIdentification/chIdentification.component";

export const chTypeUiConfigIdentificationState: Ng2StateDeclaration = { 
  name: "app.chtype.chtypeuiconfig.identification",
  url: "/identification",
  component: ChIdentificationComponent,
};