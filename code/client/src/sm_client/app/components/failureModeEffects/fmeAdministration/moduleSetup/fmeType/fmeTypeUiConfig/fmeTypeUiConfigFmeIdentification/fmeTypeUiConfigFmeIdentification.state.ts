import { Ng2StateDeclaration } from "@uirouter/angular";
import { FmeIdentificationComponent } from "../../../../../fmeIdentification/fmeIdentification.component";

export const fmeTypeUiConfigFmeIdentificationState: Ng2StateDeclaration = { 
  name: "app.fmetype.fmetypeuiconfig.fmeidentification",
  url: "/fmeidentification",
  component: FmeIdentificationComponent
};