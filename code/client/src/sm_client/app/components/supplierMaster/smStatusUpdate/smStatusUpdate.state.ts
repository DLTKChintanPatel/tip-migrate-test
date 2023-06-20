import { Ng2StateDeclaration } from "@uirouter/angular";
import { SmStatusUpdateComponent } from "./smStatusUpdate.component";

export const smStatusUpdateState: Ng2StateDeclaration = {
  name: "app.suppliermaster.smstatusupdate",
  url: "/smstatusupdate",
  component: SmStatusUpdateComponent,
  params: {
    "data" : null
  }
};