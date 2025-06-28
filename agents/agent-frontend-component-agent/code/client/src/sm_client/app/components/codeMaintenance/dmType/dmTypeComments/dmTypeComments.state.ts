import {Ng2StateDeclaration} from "@uirouter/angular";
import { DmTypeComments } from "./dmTypeComments.component";

export const dmTypeCommentsState: Ng2StateDeclaration = { 
  name: "app.dmtype.dmtypecomments",
  url: "/dmtypecomments",
  component: DmTypeComments,
};