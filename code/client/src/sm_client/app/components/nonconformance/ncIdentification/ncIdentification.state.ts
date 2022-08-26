import {Ng2StateDeclaration} from "@uirouter/angular";
import { NcIdentificationComponent } from "./ncIdentification.component";

export const ncIdentificationState: Ng2StateDeclaration = {
  name: "app.nonconformance.ncidentification",
  url: "/ncidentification",
  component: NcIdentificationComponent
};