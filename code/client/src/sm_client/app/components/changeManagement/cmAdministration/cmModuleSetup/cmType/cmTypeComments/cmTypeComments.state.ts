import { Ng2StateDeclaration } from "@uirouter/angular";
import { CmTypeCommentsComponent } from "./cmTypeComments.component";

export const cmTypeCommentsState: Ng2StateDeclaration = {
  name: "app.cmtype.cmtypecomments",
  url: "/cmtypecomments",
  component: CmTypeCommentsComponent
};