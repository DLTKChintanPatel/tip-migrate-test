import {Ng2StateDeclaration} from "@uirouter/angular";
import { GtTypeComments } from "./gtTypeComments.component";

export const gtTypeCommentsState: Ng2StateDeclaration = { 
  name: "app.gttype.gttypecomments",
  url: "/gttypecomments",
  component: GtTypeComments,
};