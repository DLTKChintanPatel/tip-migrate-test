import { Ng2StateDeclaration } from "@uirouter/angular";
import { SmCurrentRatingComponent } from "./smCurrentRating.component";

export const smCurrentRatingState: Ng2StateDeclaration = {
    name: "app.suppliermaster.smcurrentrating",
    url: "/smcurrentrating",
    component: SmCurrentRatingComponent
  };