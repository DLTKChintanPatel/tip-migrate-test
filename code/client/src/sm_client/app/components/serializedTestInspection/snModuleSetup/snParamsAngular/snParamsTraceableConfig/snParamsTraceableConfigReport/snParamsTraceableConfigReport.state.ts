import {Ng2StateDeclaration} from "@uirouter/angular";
import { SnParamsHistory } from "./snParamsHistory.component";

export const snParamsHistoryState: Ng2StateDeclaration = { 
  name: "app.snparams.snparamshistory",
  url: "/snparamshistory",
  component: SnParamsHistory,
};