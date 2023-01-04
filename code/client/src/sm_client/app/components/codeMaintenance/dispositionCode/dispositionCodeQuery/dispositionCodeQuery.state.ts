import {Ng2StateDeclaration} from "@uirouter/angular";
import {DispositionCodeQuery} from './dispositionCodeQuery.component';

export const dispositionCodeQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.dispositioncode.dispositioncodequery",
  url: "/dispositioncodequery",
  component: DispositionCodeQuery
};