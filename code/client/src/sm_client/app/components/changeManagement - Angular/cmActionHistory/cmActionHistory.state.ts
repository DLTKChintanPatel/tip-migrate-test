import { Ng2StateDeclaration } from "@uirouter/angular";
import { CmActionHistoryComponent } from "./cmActionHistory.component";

export const cmActionHistoryState: Ng2StateDeclaration = {
    name: "app.changemanagement.cmactionhistory",
    url: "/cmactionhistory",
    component: CmActionHistoryComponent
  };