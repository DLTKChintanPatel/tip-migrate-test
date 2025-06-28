import {Ng2StateDeclaration} from "@uirouter/angular";
import { RskActionHistoryComponent } from "./rskActionHistory.component";

export const rskActionHistoryState: Ng2StateDeclaration = {
  name: "app.riskmanagement.rskactionhistory",
  url: "/rskactionhistory",
  component: RskActionHistoryComponent
};