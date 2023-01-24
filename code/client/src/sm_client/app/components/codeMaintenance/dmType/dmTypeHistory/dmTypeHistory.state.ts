import {Ng2StateDeclaration} from "@uirouter/angular";
import { DmTypeHistory } from "./dmTypeHistory.component";

export const dmTypeHistoryState: Ng2StateDeclaration = { 
  name: "app.dmtype.dmtypehistory",
  url: "/dmtypehistory",
  component: DmTypeHistory,
};