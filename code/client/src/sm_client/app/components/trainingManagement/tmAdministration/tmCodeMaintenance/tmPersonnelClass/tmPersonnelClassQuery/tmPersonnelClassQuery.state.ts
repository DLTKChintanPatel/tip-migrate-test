import {Ng2StateDeclaration} from "@uirouter/angular";
import {TmPersonnelClassQuery} from './tmPersonnelClassQuery.component';

export const tmPersonnelClassQueryState: Ng2StateDeclaration = { 
  name: "app.trainingmanagement.tmpersonnelclass.tmpersonnelclassquery",
  url: "/tmpersonnelclassquery",
  component: TmPersonnelClassQuery
};