import { Ng2StateDeclaration } from "@uirouter/angular";
import { SmPartStatusComponent } from './smPartStatus.component';

export const smPartStatusState: Ng2StateDeclaration = {
  name: "app.suppliermaster.smpartstatus",
  url: "/smpartstatus",
  component: SmPartStatusComponent
};