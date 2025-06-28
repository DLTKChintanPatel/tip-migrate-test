import { Ng2StateDeclaration } from "@uirouter/angular";
import { RskTypeListComponent } from "./rskTypeList.component";

export const rskTypeListState: Ng2StateDeclaration = {
  name: "app.rsktype.rsktypelist",
  url: "/rsktypelist",
  component: RskTypeListComponent
};