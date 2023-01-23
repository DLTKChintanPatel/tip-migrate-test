import { Ng2StateDeclaration } from "@uirouter/angular";
import { LetterDistributionQueryComponent } from "./letterDistributionQuery.component";

export const letterDistributionQueryState: Ng2StateDeclaration = {
  name: "app.suppliermanagement.letterdistribution.letterdistributionquery",
  url: "/letterdistributionquery",
  component: LetterDistributionQueryComponent
};