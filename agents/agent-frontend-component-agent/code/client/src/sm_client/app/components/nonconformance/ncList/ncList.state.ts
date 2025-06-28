import {Ng2StateDeclaration} from "@uirouter/angular";
import { NcListComponent } from "./ncList.component";

export const ncListState: Ng2StateDeclaration = {
  name: "app.nonconformance.nclist",
  url: "/nclist",
  component: NcListComponent,
  params: {
    "data": null
  }
};