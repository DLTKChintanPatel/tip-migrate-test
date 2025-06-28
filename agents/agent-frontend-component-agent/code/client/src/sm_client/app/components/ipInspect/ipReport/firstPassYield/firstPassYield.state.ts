import {Ng2StateDeclaration} from "@uirouter/angular";
import {FirstPassYield} from './firstPassYield.component';

export const firstPassYieldState: Ng2StateDeclaration = {
  name: "app.firstpassyield",
  url: "/firstpassyield",
  component: FirstPassYield,
  abstract: false
};