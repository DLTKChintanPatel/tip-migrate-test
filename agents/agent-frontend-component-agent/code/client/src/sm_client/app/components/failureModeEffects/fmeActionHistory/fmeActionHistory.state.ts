import { Ng2StateDeclaration } from "@uirouter/angular";
import { FmeActionHistoryComponent } from "./fmeActionHistory.component";

export const fmeActionHistoryState: Ng2StateDeclaration = {
    name: "app.failuremodeeffects.fmeactionhistory",
    url: "/fmeactionhistory",
    component: FmeActionHistoryComponent
  };