import {Ng2StateDeclaration} from "@uirouter/angular";
import { CaClosureComponent } from "./caClosure.component";

export const caClosureState: Ng2StateDeclaration = {
  name: "app.correctiveaction.caclosure",
  url: "/caclosure",
  component: CaClosureComponent,
};