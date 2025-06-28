import {Ng2StateDeclaration} from "@uirouter/angular";
import {CaLetter} from './caLetter.component';

export const caLetterState: Ng2StateDeclaration = {
  name: "app.caletter",
  url: "/caletter",
  component: CaLetter
};
