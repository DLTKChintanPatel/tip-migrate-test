import { Ng2StateDeclaration } from "@uirouter/angular";
import { RskTypeCommentsComponent } from "./rskTypeComments.component";

export const rskTypeCommentsState: Ng2StateDeclaration = {
  name: "app.rsktype.rsktypecomments",
  url: "/rsktypecomments",
  component: RskTypeCommentsComponent
};