import {Ng2StateDeclaration} from "@uirouter/angular";
import { CaResponsePending } from "./caResponsePending.component";

export const caResponsePendingState: Ng2StateDeclaration = { 
  name: "app.careports.caresponsepending",
  url: "/caresponsepending",
  component: CaResponsePending,
};