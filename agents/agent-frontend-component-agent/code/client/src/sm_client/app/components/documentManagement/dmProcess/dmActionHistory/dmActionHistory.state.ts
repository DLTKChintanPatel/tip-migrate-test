import { Ng2StateDeclaration } from "@uirouter/angular";
import { DmActionHistory } from "./dmActionHistory.component";

export const dmActionHistoryState: Ng2StateDeclaration = {
    name: "app.documentmanagement.dmprocess.dmactionhistory",
    url: "/dmactionhistory",
    component: DmActionHistory,
};