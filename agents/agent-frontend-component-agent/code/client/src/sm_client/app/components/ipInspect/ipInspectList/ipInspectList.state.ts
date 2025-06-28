import {Ng2StateDeclaration} from "@uirouter/angular";
import { IpInspectListComponent } from "./ipInspectList.component";

export const ipInspectListState: Ng2StateDeclaration = {
  name: "app.ipinspect.ipinspectlist",
  url: "/ipinspectlist",
  component: IpInspectListComponent,
  params: {
    "data": null
  }
};