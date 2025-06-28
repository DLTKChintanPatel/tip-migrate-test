import {Ng2StateDeclaration} from "@uirouter/angular";
import { GtTypeHistory } from "./gtTypeHistory.component";

export const gtTypeHistoryState: Ng2StateDeclaration = { 
  name: "app.gttype.gttypehistory",
  url: "/gttypehistory",
  component: GtTypeHistory,
};