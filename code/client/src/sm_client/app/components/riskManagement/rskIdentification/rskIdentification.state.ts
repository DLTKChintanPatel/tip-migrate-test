import { Ng2StateDeclaration } from "@uirouter/angular";
import { RskIdentificationComponent } from "./rskIdentification.component";

export const rskIdentificationState: Ng2StateDeclaration = {
    name: "app.riskmanagement.rskidentification",
    url: "/rskidentification",
    component: RskIdentificationComponent,
    params: {
      "rsksn": null,
    }
  };