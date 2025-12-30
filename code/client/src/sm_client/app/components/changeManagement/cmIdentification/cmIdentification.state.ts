import {Ng2StateDeclaration} from "@uirouter/angular";
import { CmIdentificationComponent } from "./cmIdentification.component";

export const cmIdentificationState: Ng2StateDeclaration = {
  name: "app.changemanagement.cmidentification",
  url: "/cmidentification",
  component: CmIdentificationComponent,
  params: {
    "cmsn": null,
    "stateToReturn": null
  }
};