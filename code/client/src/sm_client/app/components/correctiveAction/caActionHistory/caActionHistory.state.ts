import {Ng2StateDeclaration} from "@uirouter/angular";
import { CaActionHistoryComponent } from "./caActionHistory.component";

export const CaActionHistoryState: Ng2StateDeclaration = {
  name: "app.correctiveaction.caactionhistory",
  url: "/caactionhistory",
  component: CaActionHistoryComponent,
  params: {
    "reverse":        false
  }
};