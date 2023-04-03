import { Ng2StateDeclaration } from "@uirouter/angular";
import { SmRatingHistoryComponent } from "./smRatingHistory.components";

export const smRatingHistoryState: Ng2StateDeclaration = {
    name: "app.suppliermaster.smratinghistory",
    url: "/smratinghistory",
    component: SmRatingHistoryComponent
  };