import {Ng2StateDeclaration} from "@uirouter/angular";
import { CaTypeComments } from "./caTypeComments.component";

export const caTypeCommentsState: Ng2StateDeclaration = { 
  name: "app.catype.catypecomments",
  url: "/catypecomments",
  component: CaTypeComments
};