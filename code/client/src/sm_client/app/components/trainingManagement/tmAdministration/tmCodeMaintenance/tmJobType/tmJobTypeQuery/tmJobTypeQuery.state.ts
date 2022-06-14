import {Ng2StateDeclaration} from "@uirouter/angular";
import {TmJobTypeQuery} from './tmJobTypeQuery.component';

export const tmJobTypeQueryState: Ng2StateDeclaration = { 
  name: "app.trainingmanagement.tmjobtype.tmjobtypequery",
  url: "/tmjobtypequery",
  component: TmJobTypeQuery
};