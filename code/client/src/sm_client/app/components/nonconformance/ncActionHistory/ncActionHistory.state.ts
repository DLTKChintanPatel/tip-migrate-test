import {Ng2StateDeclaration} from "@uirouter/angular";
import { NcActionHistoryComponent } from "./ncActionHistory.component";

export const NcActionHistoryState: Ng2StateDeclaration = {
  name: "app.nonconformance.ncactionhistory",
  url: "/ncactionhistory",
  component: NcActionHistoryComponent,
  params: {
    "reverse":        false
  }
};