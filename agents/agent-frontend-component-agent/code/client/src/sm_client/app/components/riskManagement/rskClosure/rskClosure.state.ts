import {Ng2StateDeclaration} from "@uirouter/angular";
import { RskClosureComponent } from './rskClosure.component';

export const rskClosureState: Ng2StateDeclaration = {
  name: "app.riskmanagement.rskclosure",
  url: "/rskclosure",
  component: RskClosureComponent
};