import {Ng2StateDeclaration} from "@uirouter/angular";
import { ChIdentificationComponent } from "./chIdentification.component";
export const chIdentificationState: Ng2StateDeclaration = {
  name: "app.complainthandling.chidentification",
  url: "/chidentification",
  component: ChIdentificationComponent,
  params: {
    "data": null,
    "chsn": null,
    "stateToReturn": null
  }
};