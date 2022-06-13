import {Ng2StateDeclaration} from "@uirouter/angular";
import { TmJobType }  from './tmJobType.component';

export const tmJobTypeState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.mdcategorycode",
  url: "/mdcategorycode",
  component: TmJobType,
  abstract: true
};