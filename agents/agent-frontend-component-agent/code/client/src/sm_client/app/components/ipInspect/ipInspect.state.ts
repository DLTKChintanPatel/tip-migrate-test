import {Ng2StateDeclaration} from "@uirouter/angular";
import { IpInspectComponent } from "./ipInspect.component";

export const ipInspectState: Ng2StateDeclaration = {
  name: "app.ipinspect",
  url: "/ipinspect",
  component: IpInspectComponent,
  abstract: true
};