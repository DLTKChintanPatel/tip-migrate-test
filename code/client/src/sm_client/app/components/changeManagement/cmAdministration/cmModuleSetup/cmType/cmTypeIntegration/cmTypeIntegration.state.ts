import { Ng2StateDeclaration } from "@uirouter/angular";
import { CmTypeIntegrationComponent } from "./cmTypeIntegration.component";

export const cmTypeIntegrationState: Ng2StateDeclaration = {
  name: "app.cmtype.cmtypeintegration",
  url: "/cmtypeintegration",
  component: CmTypeIntegrationComponent,
  abstract: true
};