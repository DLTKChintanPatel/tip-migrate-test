import {Ng2StateDeclaration} from "@uirouter/angular";
import { ApqIdentificationComponent } from "./apqIdentification.component";

export const apqIdentificationState: Ng2StateDeclaration = {
  name: "app.advproductquality.apqidentification",
  url: "/apqidentification",
  component: ApqIdentificationComponent,
  params: {
    "apqsn": null
  }
};