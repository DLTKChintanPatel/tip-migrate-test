import { Ng2StateDeclaration } from "@uirouter/angular";
import { SmPartCertificationComponent } from './smPartCertification.component';

export const smPartCertificationState: Ng2StateDeclaration = {
  name: "app.suppliermaster.smpartcertification",
  url: "/smpartcertification",
  component: SmPartCertificationComponent
};