import {Ng2StateDeclaration} from "@uirouter/angular";
import { LetterDistributionComponent } from "./letterDistribution.component";

export const letterDistributionState: Ng2StateDeclaration = { 
  name: "app.suppliermanagement.letterdistribution",
  url: "/letterdistribution",
  component: LetterDistributionComponent,
  abstract: true
};