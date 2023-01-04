import {Ng2StateDeclaration} from "@uirouter/angular";
import {TmPersonnelTypeQuery} from './tmPersonnelTypeQuery.component';

export const TmPersonnelTypeQueryState: Ng2StateDeclaration = { 
  name: "app.trainingmanagement.tmpersonneltype.tmpersonneltypequery",
  url: "/tmpersonneltypequery",
  component: TmPersonnelTypeQuery
};