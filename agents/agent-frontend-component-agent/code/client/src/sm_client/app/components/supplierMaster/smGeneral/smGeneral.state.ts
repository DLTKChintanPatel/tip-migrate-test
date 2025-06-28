import { Ng2StateDeclaration } from "@uirouter/angular";
import { SmGeneralComponent } from "./smGeneral.component";

export const smGeneralState: Ng2StateDeclaration = {
    name: "app.suppliermaster.smgeneral",
    url: "/smgeneral",
    component: SmGeneralComponent
  };