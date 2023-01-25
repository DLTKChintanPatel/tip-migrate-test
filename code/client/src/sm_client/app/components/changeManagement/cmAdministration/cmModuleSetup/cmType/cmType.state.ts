import {Ng2StateDeclaration} from "@uirouter/angular";
import { CmTypeComponent } from "./cmType.component";

export const cmTypeState: Ng2StateDeclaration = {
  name: "app.cmtype.cmtype",
  url: "/cmtype",
  component: CmTypeComponent,
  abstract: true
};