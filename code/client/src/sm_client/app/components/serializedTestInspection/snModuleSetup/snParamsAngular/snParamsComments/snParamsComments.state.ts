import {Ng2StateDeclaration} from "@uirouter/angular";
import { SnParamsComments } from "./snParamsComments.component";

export const snParamsCommentsState: Ng2StateDeclaration = { 
  name: "app.snparams.snparamscomments",
  url: "/snparamscomments",
  component: SnParamsComments,
};