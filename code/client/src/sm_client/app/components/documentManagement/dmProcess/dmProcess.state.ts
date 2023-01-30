import {Ng2StateDeclaration} from "@uirouter/angular";
import { DmProcessComponent } from "./dmProcess.component";

export const dmProcessState: Ng2StateDeclaration = {
  name: "app.documentmanagement.dmprocess",
  url: "/dmprocess",
  component: DmProcessComponent,
  abstract: true
};