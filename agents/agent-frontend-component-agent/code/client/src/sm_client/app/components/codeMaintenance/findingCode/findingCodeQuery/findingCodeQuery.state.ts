import {Ng2StateDeclaration} from "@uirouter/angular";
import {FindingCodeQuery} from './findingCodeQuery.component';

export const findingCodeQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.findingcode.findingcodequery",
  url: "/findingcodequery",
  component: FindingCodeQuery
};