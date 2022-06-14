import {Ng2StateDeclaration} from "@uirouter/angular";
import { TmPersonnelClass }  from './tmPersonnelClass.component';

export const tmPersonnelClassState: Ng2StateDeclaration = { 
  name: "app.trainingmanagement.tmpersonnelclass",
  url: "/tmpersonnelclass",
  component: TmPersonnelClass,
  abstract: true
};