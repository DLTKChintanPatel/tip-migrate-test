import { Ng2StateDeclaration } from "@uirouter/angular";
import { CmTypeListComponent } from "./cmTypeList.component";

export const cmTypeListState: Ng2StateDeclaration = {
  name: "app.cmtype.cmtypelist",
  url: "/cmtypelist",
  component: CmTypeListComponent
};