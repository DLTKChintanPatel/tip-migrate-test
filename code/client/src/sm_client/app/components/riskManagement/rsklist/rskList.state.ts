import {Ng2StateDeclaration} from "@uirouter/angular";
import { RskListComponent } from "./rskList.component";

export const rskListState: Ng2StateDeclaration = {
  name: "app.riskmanagement.rsklist",
  url: "/rsklist",
  component: RskListComponent,
  params: {
    "data": null
  }
};