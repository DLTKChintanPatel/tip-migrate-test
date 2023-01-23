import { Ng2StateDeclaration } from "@uirouter/angular";
import { LetterDistributionListComponent } from "./letterDistributionList.component";

export const letterDistributionListState: Ng2StateDeclaration = {
  name: "app.suppliermanagement.letterdistribution.letterdistributionlist",
  url: "/letterdistributionlist",
  component: LetterDistributionListComponent
};