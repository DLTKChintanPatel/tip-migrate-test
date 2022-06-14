import {Ng2StateDeclaration} from "@uirouter/angular";
import { TmJobType }  from './tmJobType.component';

export const tmJobTypeState: Ng2StateDeclaration = { 
  name: "app.trainingmanagement.tmjobtype",
  url: "/tmjobtype",
  component: TmJobType,
  abstract: true
};